import os
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from .models import GrantRequest, GrantResponse
from .ai_engine import generate_grant_proposal

app = FastAPI(title="AI Grant Writer API")

# Allow CORS for development (if frontend is hosted elsewhere)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/generate", response_model=GrantResponse)
async def generate_proposal(request: GrantRequest):
    try:
        if not request.api_key:
            raise HTTPException(status_code=400, detail="Gemini API Key is required")
        
        md_text, html_text = generate_grant_proposal(request, request.api_key)
        
        return GrantResponse(
            proposal_markdown=md_text,
            proposal_html=html_text
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Mount Frontend static files
FRONTEND_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend")
if os.path.exists(FRONTEND_DIR):
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
