from typing import TypedDict, Any


class ArenaState(TypedDict, total=False):
    scenario: str
    system_prompt: str
    chaos: str

    adversary_message: str
    subject_response: str

    inference_provider: str
    inference_mode: str
    inference_model: str
    fallback_used: bool
    inference_latency_ms: int
    inference_error: str

    judge: dict[str, Any]
    events: list[dict[str, Any]]
