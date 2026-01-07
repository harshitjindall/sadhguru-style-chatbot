from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel
import requests
from prompt import SYSTEM_PROMPT

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Question(BaseModel):
    question: str

OLLAMA_URL = "http://localhost:11434/api/generate"

@app.post("/ask")
def ask_question(data: Question):
    payload = {
        "model": "mistral",
        "prompt": f"{SYSTEM_PROMPT}\n\nUser question:\n{data.question}",
        "stream": False,
        "options": {
            "temperature": 0.4,
            "top_p": 0.8
        }
    }

    try:
        response = requests.post(OLLAMA_URL, json=payload)
        response.raise_for_status()
        result = response.json()
        return {"answer": result["response"]}
    except Exception as e:
        print("OLLAMA ERROR:", e)
        return {"error": str(e)}
