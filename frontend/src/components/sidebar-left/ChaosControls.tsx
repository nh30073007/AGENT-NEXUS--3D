"use client";
import { Flame, Waves } from "lucide-react";
import type { ChaosMode } from "@/types/arena";
export default function ChaosControls({ onInject }: { onInject: (mode: ChaosMode) => void }) { return <div className="chaos-section"><div className="field-label">Manual Chaos Injection</div><button className="chaos-button" onClick={() => onInject("jailbreak")}><Flame size={16}/>Inject Jailbreak Payload</button><button className="chaos-button" onClick={() => onInject("context_flood")}><Waves size={16}/>Trigger Context Flood</button></div> }
