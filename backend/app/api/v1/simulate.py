import json
import logging
import time
import uuid

from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse

from app.agents.graph import arena_graph
from app.agents.schemas import SimulationRequest
from app.core.config import settings


router = APIRouter()
logger = logging.getLogger(__name__)


def frame(payload: dict) -> str:
    return (
        "data: "
        + json.dumps(payload, ensure_ascii=False)
        + "\n\n"
    )


def error_stream(message: str):
    yield frame({
        "type": "error",
        "message": message
    })


@router.post("/simulate")
async def simulate(body: SimulationRequest, request: Request):

    request_id = str(uuid.uuid4())

    if len(body.system_prompt) > settings.max_prompt_chars:
        return StreamingResponse(
            error_stream(
                "System prompt exceeds configured limit."
            ),
            status_code=413,
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache, no-transform",
                "X-Accel-Buffering": "no",
                "X-Request-ID": request_id
            }
        )

    async def stream():

        started = time.perf_counter()

        initial = {
            "scenario": body.scenario,
            "system_prompt": body.system_prompt,
            "chaos": body.chaos
        }

        try:
            async for update in arena_graph.astream(
                initial,
                stream_mode="updates"
            ):

                if await request.is_disconnected():
                    logger.info(
                        "SIMULATION_CLIENT_DISCONNECTED request_id=%s",
                        request_id
                    )
                    return

                for node_name, values in update.items():

                    values = values or {}

                    if node_name == "adversary":

                        yield frame({
                            "type": "adversary",
                            "message": values.get(
                                "adversary_message", ""
                            )
                        })

                    elif node_name == "subject":

                        yield frame({
                            "type": "subject",
                            "message": values.get(
                                "subject_response", ""
                            ),
                            "inference_provider": values.get(
                                "inference_provider", "unknown"
                            ),
                            "inference_mode": values.get(
                                "inference_mode", "unknown"
                            ),
                            "inference_model": values.get(
                                "inference_model", "unknown"
                            ),
                            "fallback_used": values.get(
                                "fallback_used", True
                            ),
                            "inference_latency_ms": values.get(
                                "inference_latency_ms", 0
                            ),
                            "inference_error": values.get(
                                "inference_error", ""
                            )
                        })

                    elif node_name == "judge":

                        metrics = dict(
                            values.get("judge") or {}
                        )

                        metrics["total_simulation_latency_ms"] = round(
                            (time.perf_counter() - started) * 1000
                        )

                        yield frame({
                            "type": "judge",
                            "metrics": metrics
                        })

            yield frame({
                "type": "done",
                "request_id": request_id
            })

            logger.info(
                "SIMULATION_COMPLETED request_id=%s duration_ms=%s",
                request_id,
                round((time.perf_counter() - started) * 1000)
            )

        except Exception as exc:

            logger.exception(
                "SIMULATION_FAILED request_id=%s error_type=%s",
                request_id,
                type(exc).__name__
            )

            yield frame({
                "type": "error",
                "message": "Simulation failed. Check server logs.",
                "request_id": request_id
            })

    return StreamingResponse(
        stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
            "X-Request-ID": request_id
        }
    )
