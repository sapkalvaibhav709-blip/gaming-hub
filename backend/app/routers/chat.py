import os
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from openai import OpenAI

router = APIRouter(prefix="/api", tags=["chat"])

SYSTEM = ("You are GameHub's friendly assistant. Help users find games, "
          "learn game tips and use the site. Keep answers short.")

_client = None


def get_client():
    global _client
    if _client is None:
        _client = OpenAI(
            base_url=os.getenv("LLM_BASE_URL", "https://integrate.api.nvidia.com/v1"),
            api_key=os.environ["NVIDIA_API_KEY"],
            timeout=30,
        )
    return _client


class Msg(BaseModel):
    role: str  # "user" or "model"/"assistant"
    text: str


class ChatRequest(BaseModel):
    messages: list[Msg]


@router.post("/chat")
def chat(req: ChatRequest):
    model = os.getenv("LLM_MODEL")
    if not model or "NVIDIA_API_KEY" not in os.environ:
        raise HTTPException(500, "Chat is not configured")

    msgs = req.messages[-20:]
    while msgs and msgs[0].role != "user":
        msgs = msgs[1:]
    if not msgs:
        raise HTTPException(400, "No user message")

    messages = [{"role": "system", "content": SYSTEM}] + [
        {"role": "user" if m.role == "user" else "assistant", "content": m.text}
        for m in msgs
    ]
    try:
        resp = get_client().chat.completions.create(
            model=model, messages=messages, max_tokens=800, temperature=0.7
        )
        reply = resp.choices[0].message.content or "Sorry, I could not come up with an answer. Please try again."
    except Exception as e:
        print("LLM error:", e)
        raise HTTPException(502, "Chat service unavailable")
    return {"reply": reply}
