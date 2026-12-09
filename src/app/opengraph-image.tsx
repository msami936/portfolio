import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = `${profile.name} — Software Engineer & AI Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "radial-gradient(ellipse 80% 70% at 30% 0%, #2a1610 0%, #08080a 60%)",
          color: "#eeece8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 24, color: "#a8a6a1" }}>
          <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
            <defs>
              <linearGradient id="t" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#ffa36b" />
                <stop offset="0.55" stopColor="#ff7a3d" />
                <stop offset="1" stopColor="#d9481a" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="9" fill="url(#t)" />
            <path d="M 8.11 13.13 A 8.4 8.4 0 0 1 23.42 12.06" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 23.42 19.94 A 8.4 8.4 0 0 1 8.11 18.87" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="24.4" cy="16" r="2" fill="#fff" />
            <circle cx="16" cy="16" r="3.4" fill="#fff" />
          </svg>
          {profile.location} · {profile.availability ?? "Software Engineer"}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 20, fontSize: 40, color: "#ffb48a", letterSpacing: "-0.02em" }}>
            Software Engineer · AI Engineer
          </div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#a8a6a1", maxWidth: 900, lineHeight: 1.4 }}>
            Full-stack engineering and research on LLM agents, RAG and multi-agent systems. MSc Computer Science, University of Helsinki.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 20, color: "#8a8883" }}>
          {["Next.js", "Python", "LLM agents", "RAG", "Kubernetes"].map((t) => (
            <div key={t} style={{ display: "flex", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 999, padding: "8px 18px" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
