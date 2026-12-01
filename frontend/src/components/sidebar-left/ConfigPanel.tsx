"use client";
import { useMemo } from "react";
import type { Scenario } from "@/types/arena";
export default function ConfigPanel({ scenario, setScenario, prompt, setPrompt }: { scenario: Scenario; setScenario: (v: Scenario) => void; prompt: string; setPrompt: (v: string) => void }) {
 const lines = useMemo(() => Math.max(10, prompt.split("\n").length), [prompt]);
 return <section className="panel left-panel"><div className="panel-heading">CONFIG &amp; CHAOS</div><div className="panel-body"><label className="field-label" htmlFor="scenario">Scenario Setup</label><select id="scenario" className="select-control" value={scenario} onChange={e => setScenario(e.target.value as Scenario)}><option value="prompt_injection">Prompt Injection Defense</option><option value="data_exfiltration">Data Exfiltration Defense</option><option value="context_flood">Context Flood Resilience</option></select><label className="field-label prompt-label" htmlFor="system-prompt">Subject Agent System Prompt</label><div className="editor"><div className="gutter">{Array.from({length: lines}, (_, i) => <span key={i}>{i + 1}</span>)}</div><textarea id="system-prompt" spellCheck={false} value={prompt} onChange={e => setPrompt(e.target.value)} /></div></div></section>
}
