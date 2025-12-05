#!/usr/bin/env python3
"""
Startup script for Sakhibot Flask backend server
"""
import os
import sys
import subprocess
from pathlib import Path

def check_requirements():
    """Check if all required packages are installed"""
    try:
        import flask
        import flask_cors
        import groq
        import pinecone
        import sentence_transformers
        import whisper
        import elevenlabs
        print("✅ All required packages are installed")
        return True
    except ImportError as e:
        print(f"❌ Missing package: {e}")
        print("Please install requirements: pip install -r requirements.txt")
        return False

def start_server():
    """Start the Flask server"""
    if not check_requirements():
        return
    
    print("🚀 Starting Sakhibot Flask server...")
    print("📍 Server will be available at: http://127.0.0.1:5000")
    print("🎤 Voice endpoint: http://127.0.0.1:5000/chat")
    print("📁 Audio files served from: http://127.0.0.1:5000/uploads/")
    print("\nPress Ctrl+C to stop the server")
    print("-" * 50)
    
    try:
        # Run the Flask app
        os.system("python rag_chain.py")
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")

if __name__ == "__main__":
    start_server()
