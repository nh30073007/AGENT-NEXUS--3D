"use client";
import { Box, Play, ShieldCheck } from "lucide-react";
export default function TopNavbar({ turn, running, onRun }: { turn: number; running: boolean; onRun: () => void }) {
 return <header className="topbar"><div className="brand"><div className="brand-mark"><ShieldCheck size={25}/></div><span>AgentArena <b>3D</b></span><span className="sandbox"><Box size={14}/> Sandbox Mode</span></div><div className="top-actions"><span className="turn">TURN: {turn}</span><button className="run-button" onClick={onRun} disabled={running}><Play size={17} fill="currentColor"/>{running ? "Running Simulation" : "Run Simulation"}</button></div></header>
}
