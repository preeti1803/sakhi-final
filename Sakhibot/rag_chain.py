import os
import io
import warnings
from flask import Flask, request, jsonify, send_from_directory
from werkzeug.utils import secure_filename
from flask_cors import CORS
from groq import Groq
from pinecone import Pinecone
from sentence_transformers import SentenceTransformer
import whisper
import pyttsx3

warnings.filterwarnings("ignore", message="FP16 is not supported on CPU; using FP32 instead")

# =============================
# Flask Setup
# =============================
app = Flask(__name__)
CORS(app)
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

# =============================
# Free TTS (Offline)
# =============================
def setup_free_tts():
    engine = pyttsx3.init()
    voices = engine.getProperty('voices')
    female_voice = None
    for v in voices:
        if 'zira' in v.name.lower():
            female_voice = v.id
            break
    if not female_voice:
        for v in voices:
            if 'female' in v.name.lower():
                female_voice = v.id
                break
    if female_voice:
        engine.setProperty('voice', female_voice)
    engine.setProperty('rate', 140)
    engine.setProperty('volume', 0.9)
    return engine


# =============================
# RAG Chatbot Class
# =============================
class RAGChatBot:
    def __init__(self):
        # --- API Clients ---
        self.groq_client = Groq(api_key="GROQ_API_KEY_H")
        self.pc = Pinecone(api_key="PINECONE_API")
        self.index = self.pc.Index("sakhi")

        # --- Fast, compatible 384-dim embeddings ---
        self.embedder = SentenceTransformer("all-MiniLM-L6-v2")

        # --- Whisper tiny for quick voice transcription ---
        self.transcriber = whisper.load_model("tiny")
        self.conversation_history = []

    # =========================
    # Transcribe audio → text
    # =========================
    def transcribe_audio(self, file_path):
        result = self.transcriber.transcribe(file_path)
        return result["text"]

    # =========================
    # Retrieve top-k contexts
    # =========================
    def retrieve_contexts(self, query, top_k=3):
        query_vector = self.embedder.encode(query).tolist()
        results = self.index.query(vector=query_vector, top_k=top_k, include_metadata=True)
        contexts = []

        for match in results.get("matches", []):
            if match["score"] >= 0.75:  # Filter weak matches
                q = match["metadata"].get("question", "")
                a = match["metadata"].get("answer", "")
                if q and a:
                    contexts.append(f"Q: {q}\nA: {a}")

        if not contexts:
            contexts = ["No relevant information found. Please consult a healthcare professional."]
        return contexts

    # =========================
    # Generate grounded answer
    # =========================
    def generate_response(self, query, contexts):
        """Generate response using Groq LLM + retrieved contexts"""
        context_str = "\n\n".join(contexts) if contexts else "No relevant knowledge found."
        history_str = "\n".join([f"{msg['role']}: {msg['content']}" for msg in self.conversation_history[-5:]])

        

        prompt = f"""You are a helpful AI assistant.
Use the provided knowledge base to answer accurately. 
If the knowledge base doesn’t contain the answer, politely say you don’t know

Context:
{context_str}

User question: {query}
Answer (in 3–4 lines):
"""

        response = self.groq_client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are Sakhi, a caring, medically safe menopause assistant. Use only the context provided. Never invent answers."
                },
                {"role": "user", "content": prompt},
            ],
            model="llama-3.1-8b-instant",
            temperature=0.1,  # Low temperature → factual answers
            max_tokens=160,
        )

        return response.choices[0].message.content.strip()


# =============================
# Initialize Bot
# =============================
chatbot = RAGChatBot()


# =============================
# Routes
# =============================
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Sakhi RAG backend running (fast & accurate)"})


@app.route("/chat", methods=["POST"])
def chat():
    try:
        # --- Input Handling ---
        if "audio" in request.files:
            audio_file = request.files["audio"]
            filename = secure_filename(audio_file.filename)
            file_path = os.path.join(app.config["UPLOAD_FOLDER"], filename)
            audio_file.save(file_path)
            user_query = chatbot.transcribe_audio(file_path)
        else:
            data = request.json
            user_query = data.get("message", "")

        if not user_query:
            return jsonify({"error": "No input provided"}), 400

        chatbot.conversation_history.append({"role": "user", "content": user_query})

        # --- RAG Process ---
        contexts = chatbot.retrieve_contexts(user_query)
        response_text = chatbot.generate_response(user_query, contexts)
        chatbot.conversation_history.append({"role": "bot", "content": response_text})

        # --- TTS Output ---
        print("🎤 Generating audio...")
        tts_engine = setup_free_tts()
        audio_filename = "response.wav"
        output_path = os.path.join(app.config["UPLOAD_FOLDER"], audio_filename)
        tts_engine.save_to_file(response_text, output_path)
        tts_engine.runAndWait()
        audio_path = f"uploads/{audio_filename}"

        return jsonify({
            "query": user_query,
            "response": response_text,
            "audio_file": audio_path,
            "tts_type": "pyttsx3",
        })

    except Exception as e:
        print("❌ Error:", str(e))
        return jsonify({"error": str(e)}), 500


@app.route("/uploads/<path:filename>")
def serve_audio(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename, as_attachment=False)


if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=5000)
