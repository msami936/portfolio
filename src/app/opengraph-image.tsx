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
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: "#a8a6a1" }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#ff8a4c" }} />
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
