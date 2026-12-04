import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.v1.simulate import router as simulation_router


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s"
)

logger = logging.getLogger(__name__)


app = FastAPI(
    title=settings.app_name,
    version="1.2.0",
    description=(
        "AgentArena 3D AI agent evaluation platform. "
        "Supports streaming simulation and inference diagnostics."
    )
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization", "X-Request-ID"],
    expose_headers=["X-Request-ID"]
)

app.include_router(
    simulation_router,
    prefix="/api/v1",
    tags=["simulation"]
)


@app.get("/")
async def root():
    return {
        "service": "agent-arena-3d",
        "name": settings.app_name,
        "status": "online",
        "docs": "/docs",
        "health": "/health"
    }


@app.get("/health")
async def health():
    configured = bool(settings.groq_api_key.strip())

    return {
        "status": "ok",
        "service": "agent-arena-3d",
        "environment": settings.app_env,
        "groq_configured": configured,
        "configured_provider": "groq" if configured else "demo",
        "configured_model": settings.groq_model if configured else None,
        "inference_note": (
            "Configuration only. Actual inference success "
            "is reported by the simulation endpoint."
        )
    }
