import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { arena: { bg: "#0B0F17", panel: "#111622", border: "#1E293B", cyan: "#56D9FF", rose: "#FB7185" } } } }, plugins: [] };
export default config;
