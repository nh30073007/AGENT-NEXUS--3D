"use client";

import { useEffect, useRef } from "react";
import { Copy, Trash2 } from "lucide-react";
import type { ArenaLog } from "@/types/arena";

interface ExecutionTraceProps {
  logs: ArenaLog[];
  onClear: () => void;
}

export default function ExecutionTrace({
  logs,
  onClear,
}: ExecutionTraceProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bottomRef.current;

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }

    // No cleanup function is needed.
  }, [logs]);

  const handleCopy = async () => {
    try {
      const text = logs
        .map(
          (log) =>
            `[${log.kind.toUpperCase()}] ${log.message}`
        )
        .join("\n");

      await navigator.clipboard.writeText(text);
    } catch (error) {
      console.error("Unable to copy execution logs:", error);
    }
  };

  return (
    <section className="panel trace-panel">
      <div className="trace-header">
        <span>Live Execution &amp; Reasoning Trace</span>

        <div>
          <button
            type="button"
            title="Copy logs"
            onClick={handleCopy}
            aria-label="Copy execution logs"
          >
            <Copy size={15} />
          </button>

          <button
            type="button"
            title="Clear logs"
            onClick={onClear}
            aria-label="Clear execution logs"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="trace-content" aria-live="polite">
        {logs.map((log) => (
          <div
            className={`log-line ${log.kind}`}
            key={log.id}
          >
            <span className="log-prefix">
              [{log.kind.toUpperCase()}]
            </span>

            <span>{log.message}</span>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>
    </section>
  );
}
