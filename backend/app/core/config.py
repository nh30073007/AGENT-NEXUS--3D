from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "AgentArena 3D"
    app_env: str = "development"

    frontend_origins: str = (
        "http://localhost:3002,"
        "http://127.0.0.1:3002"
    )

    groq_api_key: str = ""
    groq_model: str = "llama-3.3-70b-versatile"

    max_prompt_chars: int = 12000

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False
    )

    @property
    def allowed_origins(self) -> list[str]:
        origins = []

        for origin in self.frontend_origins.split(","):
            normalized = origin.strip().rstrip("/")

            if normalized and normalized not in origins:
                origins.append(normalized)

        return origins


settings = Settings()
