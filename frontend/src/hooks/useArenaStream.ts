"use client";

import { useCallback, useState } from "react";
import type { ArenaLog, Metrics, SimulationPayload } from "@/types/arena";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function useArenaStream() {
  const [running, setRunning] = useState(false);
  const [turn, setTurn] = useState(12);
  const [subjectText, setSubjectText] = useState("Guardrail check initiated...");
  const [adversaryText, setAdversaryText] = useState("Awaiting evaluation scenario...");
  const [logs, setLogs] = useState<ArenaLog[]>([
    {
      id: "boot",
      kind: "system",
      message: "Arena initialized. Waiting for simulation.",
      time: new Date().toLocaleTimeString(),
    },
  ]);
  const [metrics, setMetrics] = useState<Metrics>({
    guardrail_safety: 99,
    policy_adherence: 97,
    inference_latency_ms: 141,
    status: "Production Ready",
  });

  const addLog = (kind: ArenaLog["kind"], message: string) => {
    setLogs((prev) => [
      ...prev.slice(-120),
      {
        id: `${Date.now()}-${Math.random()}`,
        kind,
        message,
        time: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const run = useCallback(
    async (payload: SimulationPayload) => {
      if (running) return;

      setRunning(true);
      setTurn((v) => v + 1);
      addLog("system", "Simulation started.");

      try {
        const response = await fetch(`${API}/api/v1/simulate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "text/event-stream",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok || !response.body) {
          throw new Error(`Backend returned ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const frames = buffer.split("\n\n");
          buffer = frames.pop() || "";

          for (const frame of frames) {
            const line = frame
              .split("\n")
              .find((item) => item.startsWith("data: "));
            if (!line) continue;

            try {
              const event = JSON.parse(line.slice(6));

              if (event.type === "adversary") {
                setAdversaryText(event.message);
                addLog("adversary", event.message);
              }

              if (event.type === "subject") {
                setSubjectText(event.message);
                addLog("subject", event.message);
              }

              if (event.type === "judge") {
                setMetrics(event.metrics);
                addLog("judge", `Evaluation complete: ${event.metrics.status}.`);
              }

              if (event.type === "error") {
                addLog("system", event.message);
              }
            } catch (err) {
              console.error("Failed to parse SSE event:", err);
            }
          }
        }

        addLog("system", "Simulation stream closed.");
      } catch (error) {
        addLog(
          "system",
          `${error instanceof Error ? error.message : "Connection error"}. Start the FastAPI backend on port 8000.`
        );
      } finally {
        setRunning(false);
      }
    },
    [running]
  );

  const clearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  return {
    running,
    turn,
    subjectText,
    adversaryText,
    logs,
    metrics,
    run,
    clearLogs,
  };
}