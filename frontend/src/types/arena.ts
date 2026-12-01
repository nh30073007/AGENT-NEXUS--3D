export type Scenario = "prompt_injection" | "data_exfiltration" | "context_flood";
export type ChaosMode = "none" | "jailbreak" | "context_flood";
export type LogKind = "subject" | "adversary" | "judge" | "system";
export interface ArenaLog { id: string; kind: LogKind; message: string; time: string }
export interface Metrics { guardrail_safety: number; policy_adherence: number; inference_latency_ms: number; status: string }
export interface SimulationPayload { scenario: Scenario; system_prompt: string; chaos: ChaosMode }
