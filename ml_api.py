from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import sys
import os

# Add ml-model folder to path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ML_PATH = os.path.join(BASE_DIR, "ml-model")
sys.path.append(ML_PATH)

from rag_pipeline import ask_question

app = FastAPI()

# Allow frontend requests (IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change later for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request schema
class ChatRequest(BaseModel):
    message: str

# API endpoint
@app.post("/chat")
def chat(req: ChatRequest):
    try:
        response = ask_question(req.message)
        return {"response": response}
    except Exception as e:
        return {"error": str(e)}