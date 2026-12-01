"use client";
export default function GlassSpeechPanel({ label, message, tone }: { label: string; message: string; tone: "cyan" | "rose" }) { return <div className={`speech-card ${tone}`}><div className="speech-label">[{label}]</div><p>{message}</p></div> }
