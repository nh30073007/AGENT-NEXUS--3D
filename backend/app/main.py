from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1.simulate import router as simulation_router

app = FastAPI(title=settings.app_name, version="1.0.0", description="AgentArena 3D evaluation sandbox")
app.add_middleware(CORSMiddleware, allow_origins=settings.allowed_origins, allow_credentials=True, allow_methods=["GET", "POST", "OPTIONS"], allow_headers=["*"])
app.include_router(simulation_router, prefix="/api/v1", tags=["simulation"])

@app.get("/health")
async def health():
    return {"status": "ok", "service": "agent-arena-3d", "inference": "groq" if settings.groq_api_key else "demo"}
