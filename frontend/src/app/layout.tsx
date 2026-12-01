import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AgentArena 3D | AI Red-Team Sandbox", description: "Interactive AI agent stress-testing and evaluation sandbox." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
