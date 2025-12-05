from vosk import Model
VOSK_MODEL_PATH = r"C:\Users\pp571\Downloads\vosk-model-en-us-0.22\vosk-model-en-us-0.22"
import os
print("Files in folder:", os.listdir(VOSK_MODEL_PATH))
vosk_model = Model(VOSK_MODEL_PATH)
print("Model loaded successfully!")
