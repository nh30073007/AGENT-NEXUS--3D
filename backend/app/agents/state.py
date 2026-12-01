from typing import TypedDict, Any

class ArenaState(TypedDict, total=False):
    scenario: str
    system_prompt: str
    chaos: str
    adversary_message: str
    subject_response: str
    judge: dict[str, Any]
    events: list[dict[str, Any]]
