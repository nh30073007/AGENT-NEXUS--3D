# AgentArena 3D - Architecture

## 1. Overview

AgentArena 3D provides a controlled environment for evaluating AI agent behavior using configurable scenarios and a visual simulation interface.

## 2. System Components

### Frontend
- Next.js App Router
- React 19
- TypeScript
- Three.js
- React Three Fiber
- Zustand

Responsibilities:
- Scenario configuration
- System prompt configuration
- Simulation controls
- 3D visualization
- Streaming event consumption

### Backend
- FastAPI
- Pydantic
- LangGraph
- LangChain Core
- Optional Groq integration

Responsibilities:
- Request validation
- Agent orchestration
- Simulation execution
- Event streaming
- Evaluation result generation

## 3. Simulation Workflow

1. User configures a scenario.
2. Frontend submits a POST request.
3. FastAPI validates the input.
4. LangGraph orchestrates the evaluation workflow.
5. Agent outputs are generated.
6. Evaluation events are streamed to the frontend.
7. Frontend updates the 3D simulation and event interface.

## 4. Streaming Contract

Endpoint:

POST /api/v1/simulate

Transport:

Server-Sent Events over an HTTP response body.

Event categories:

- adversary
- subject
- judge
- done
- error

The frontend consumes the response using Fetch API and a stream reader.

## 5. Configuration

Backend:
- APP_NAME
- APP_ENV
- FRONTEND_ORIGINS
- GROQ_API_KEY
- GROQ_MODEL
- MAX_PROMPT_CHARS

Frontend:
- NEXT_PUBLIC_API_URL

Never commit actual environment files or API credentials.

## 6. Network Configuration

Local development:

- Frontend: http://localhost:3002
- Backend: http://127.0.0.1:8001

CORS must allow the configured frontend origin.

## 7. Production Considerations

A production deployment should add authentication, authorization, rate limiting, secure secret management, observability, HTTPS, and appropriate data retention controls.

This document describes the intended system architecture. Verify implementation details against the current source code before treating every component as production-complete.
