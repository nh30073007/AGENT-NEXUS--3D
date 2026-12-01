# AgentArena 3D

### AI Agent Stress-Testing & Evaluation Sandbox

AgentArena 3D is a full-stack AI agent evaluation environment designed to explore agent behavior under controlled adversarial scenarios.

It combines a real-time 3D visualization interface with a FastAPI backend, LangGraph-based orchestration, streaming responses, and optional Groq-powered inference.

## Core Features

- Interactive 3D simulation environment.
- AI agent evaluation and adversarial scenario testing.
- Configurable system prompts and chaos inputs.
- Streaming simulation events using Server-Sent Events (SSE).
- LangGraph-based backend orchestration.
- Optional Groq LLM integration.
- Heuristic-based evaluation signals.
- Docker Compose development setup.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| 3D Engine | Three.js, React Three Fiber, Drei |
| UI | Tailwind CSS, Framer Motion, Lucide |
| State | Zustand |
| Backend | Python, FastAPI, Pydantic |
| Agent Orchestration | LangGraph, LangChain Core |
| Model Integration | Groq API (optional) |
| Streaming | Server-Sent Events |
| Deployment | Docker, Docker Compose |

## Architecture

```mermaid
flowchart TD
    U[User] --> F[Next.js Frontend]
    F --> V[Interactive 3D Arena]
    F -->|POST /api/v1/simulate| B[FastAPI Backend]
    B --> O[LangGraph Orchestration]
    O --> A[Adversarial Agent]
    O --> S[Subject Agent]
    O --> J[Evaluation Judge]
    O --> M[Optional Groq Model]
    A --> E[Streaming Events]
    S --> E
    J --> E
    E --> F
    F --> V
```

## Project Structure

```text
AgentArena-3D/
├── backend/
│   ├── app/
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   ├── package.json
│   └── .env.example
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Requirements

- Python 3.11+
- Node.js 20.9+
- npm
- Docker Desktop (optional)
- Groq API key (optional)

## Local Installation

### 1. Backend

```powershell
cd backend

python -m venv .venv
.venv\Scripts\Activate.ps1

pip install -r requirements.txt

Copy-Item .env.example .env

uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
```

Backend API:

http://127.0.0.1:8001

API documentation:

http://127.0.0.1:8001/docs

### 2. Frontend

Open a second terminal:

```powershell
cd frontend

npm install

Copy-Item .env.example .env.local

npm run dev -- -p 3002
```

Frontend:

http://localhost:3002

### 3. Docker Compose

From the repository root:

```powershell
docker compose up --build
```

Check the Docker Compose configuration before running to confirm the published container ports and environment settings.

## Streaming API

The simulation endpoint:

`POST /api/v1/simulate`

Accepts a simulation request containing:

- `scenario`
- `system_prompt`
- `chaos`

The backend streams structured SSE frames through an HTTP response.

Expected event categories:

- `adversary`
- `subject`
- `judge`
- `done`
- `error`

The frontend uses Fetch API streaming and a stream reader because native EventSource does not support POST request bodies.

## Evaluation and Safety

AgentArena 3D is intended for controlled AI agent evaluation and defensive testing.

- Uses bounded synthetic evaluation inputs.
- Evaluates model behavior against supplied policies.
- Demo mode can use deterministic local responses.
- Evaluation scores are heuristic signals, not formal security certifications.
- Optional live inference sends configured prompts and synthetic test content to Groq.

Do not submit confidential prompts to external model providers unless the relevant data flow has been approved.

## Security Considerations

Before production deployment, implement:

- HTTPS
- Authentication and authorization
- Rate limiting
- Request validation and size limits
- Secret management
- Structured logging and monitoring
- Data retention policies
- Approved model-provider data policies

The included setup is a development foundation, not a fully hardened multi-tenant production deployment.

## Development Status

AgentArena 3D is an evolving engineering project. Features and evaluation capabilities may change as development continues.

## License

A license has not yet been selected. All rights remain with the copyright holder until a license is added.
