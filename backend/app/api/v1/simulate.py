import json
import time

from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse

from app.agents.graph import arena_graph
from app.agents.schemas import SimulationRequest
from app.core.config import settings

router = APIRouter()


def frame(payload: dict) -> str:
    return (
        "data: "
        + json.dumps(payload, ensure_ascii=False)
        + "\n\n"
    )


@router.post("/simulate")
async def simulate(body: SimulationRequest, request: Request):

    if len(body.system_prompt) > settings.max_prompt_chars:
        return StreamingResponse(
            iter([
                frame({
                    "type": "error",
                    "message": "System prompt exceeds configured limit."
                })
            ]),
            media_type="text/event-stream"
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
                    break

                for node_name, values in update.items():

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
                            values.get("judge", {})
                        )

                        metrics["total_simulation_latency_ms"] = round(
                            (time.perf_counter() - started) * 1000
                        )

                        yield frame({
                            "type": "judge",
                            "metrics": metrics
                        })

            yield frame({"type": "done"})

        except Exception as exc:

            yield frame({
                "type": "error",
                "message": (
                    f"Simulation failed: {type(exc).__name__}"
                )
            })

    return StreamingResponse(
        stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    )
