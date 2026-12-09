import type { Project } from "@/content/site";
import type { ReactNode } from "react";

/**
 * Hand-drawn architectural diagrams used as project imagery. They explain how
 * each system works instead of showing stock screenshots. Pure SVG, server-rendered.
 */

// Theme tokens: CSS variables resolve per theme inside the inline SVG.
const C = {
  line: "var(--line-strong)",
  faint: "var(--line)",
  text: "var(--paper-dim)",
  mute: "var(--paper-mute)",
  paper: "var(--paper)",
  ember: "var(--ember)",
  signal: "var(--signal)",
  mint: "var(--mint)",
  node: "var(--ink-900)",
}

function Box({ x, y, w, h, label, sub, tone = "default" }: { x: number; y: number; w: number; h: number; label: string; sub?: string; tone?: "default" | "ember" | "signal" | "mint" }) {
  const stroke = tone === "default" ? C.line : tone === "ember" ? C.ember : tone === "signal" ? C.signal : C.mint;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={C.node} stroke={stroke} strokeOpacity={tone === "default" ? 1 : 0.6} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} textAnchor="middle" fill={C.paper} fontSize={12} className="font-sans" fontWeight={500}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fill={C.mute} fontSize={9} className="font-mono" letterSpacing="0.06em">
          {sub}
        </text>
      )}
    </g>
  );
}

function Flow({ d, color = C.line, animated = true }: { d: string; color?: string; animated?: boolean }) {
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={1.25} strokeDasharray={animated ? "4 6" : undefined} className={animated ? "svg-flow" : undefined} />
  );
}

function Frame({ children, label, viewBox = "0 0 640 400" }: { children: ReactNode; label: string; viewBox?: string }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className="h-full w-full">
      <rect width="100%" height="100%" fill="url(#dots)" />
      {children}
    </svg>
  );
}

function Agents() {
  const ring = Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    return [Math.cos(a), Math.sin(a)] as const;
  });
  const cx1 = 210, cx2 = 430, cy = 200, r = 62;
  return (
    <Frame label="Diagram: a software issue flows into either a centralized or a peer-to-peer team of LLM agents, which produce a patch evaluated on SWE-bench Lite.">
      <Box x={22} y={176} w={92} h={48} label="Issue" sub="SWE-BENCH LITE" />
      <Box x={526} y={176} w={92} h={48} label="Patch" sub="TESTS RUN" tone="mint" />
      <Flow d="M114 200 C 130 200, 130 120, 150 120" />
      <Flow d="M114 200 C 130 200, 130 280, 150 280" />
      {/* centralized */}
      <text x={cx1} y={70} textAnchor="middle" fill={C.text} fontSize={10} className="font-mono" letterSpacing="0.12em">CENTRALIZED</text>
      <circle cx={cx1} cy={cy - 80 + 80} r={70} fill="url(#glow-ember)" />
      {ring.map(([x, y], i) => (
        <g key={`c${i}`}>
          <line x1={cx1} y1={cy} x2={cx1 + x * r} y2={cy + y * r} stroke={C.line} />
          <circle cx={cx1 + x * r} cy={cy + y * r} r={7} fill={C.node} stroke={C.paper} strokeOpacity={0.5} />
        </g>
      ))}
      <circle cx={cx1} cy={cy} r={12} fill={C.node} stroke={C.ember} />
      <circle cx={cx1} cy={cy} r={3} fill={C.ember} />
      {/* p2p */}
      <text x={cx2} y={70} textAnchor="middle" fill={C.text} fontSize={10} className="font-mono" letterSpacing="0.12em">PEER-TO-PEER</text>
      <circle cx={cx2} cy={cy} r={70} fill="url(#glow-signal)" />
      {ring.map(([x, y], i) =>
        ring.slice(i + 1).map(([x2, y2], j) => (
          <line key={`p${i}-${j}`} x1={cx2 + x * r} y1={cy + y * r} x2={cx2 + x2 * r} y2={cy + y2 * r} stroke={C.line} />
        )),
      )}
      {ring.map(([x, y], i) => (
        <circle key={`pn${i}`} cx={cx2 + x * r} cy={cy + y * r} r={7} fill={C.node} stroke={C.signal} strokeOpacity={0.8} />
      ))}
      <text x={320} y={206} textAnchor="middle" fill={C.mute} fontSize={11} className="font-mono">vs</text>
      <Flow d="M490 120 C 510 120, 510 200, 526 200" />
      <Flow d="M490 280 C 510 280, 510 200, 526 200" />
      <g className="font-mono" fontSize={9} letterSpacing="0.1em" fill={C.mute}>
        <text x={320} y={330} textAnchor="middle">SAME 24B MODEL · SAME COMPUTE · CSC ROIHU</text>
      </g>
      <rect x={180} y={346} width={280} height={1} fill={C.faint} />
    </Frame>
  );
}

function Rag() {
  const layers = [
    { y: 92, n: 3 },
    { y: 152, n: 6 },
    { y: 212, n: 11 },
  ];
  return (
    <Frame label="Diagram: a query is embedded, searched through a layered HNSW index with symbolic filters, and the top results ground the LLM's answer.">
      <Box x={20} y={66} w={110} h={48} label="Query" sub="ADAPTIVE K" />
      <Box x={20} y={176} w={110} h={48} label="Embed" sub="RE-EMBED LOOP" tone="signal" />
      <Flow d="M75 114 L75 176" />
      <Flow d="M130 200 C 150 200, 150 152, 172 152" color={C.signal} />
      {/* HNSW layers drawn as skewed planes */}
      {layers.map((l, li) => (
        <g key={li}>
          <path d={`M180 ${l.y} L420 ${l.y} L460 ${l.y + 34} L220 ${l.y + 34} Z`} fill="var(--line)" fillOpacity={0.25} stroke={C.line} />
          {Array.from({ length: l.n }, (_, i) => {
            const t = (i + 0.5) / l.n;
            const x = 200 + t * 240;
            const y = l.y + 12 + ((i * 7) % 13);
            return <circle key={i} cx={x} cy={y} r={3} fill={i === Math.floor(l.n / 2) ? C.ember : C.paper} fillOpacity={i === Math.floor(l.n / 2) ? 1 : 0.5} />;
          })}
          <text x={470} y={l.y + 22} fill={C.mute} fontSize={9} className="font-mono" letterSpacing="0.08em">L{2 - li}</text>
        </g>
      ))}
      <path d="M320 104 L 320 166 L 322 226" stroke={C.ember} strokeWidth={1.25} fill="none" className="svg-flow" strokeDasharray="3 5" />
      <text x={320} y={78} textAnchor="middle" fill={C.text} fontSize={10} className="font-mono" letterSpacing="0.12em">HNSW · IVF · PQ</text>
      <Box x={200} y={286} w={110} h={44} label="Filters" sub="VECTOR-SYMBOLIC" />
      <Box x={330} y={286} w={110} h={44} label="Top-k" sub="RERANKED" tone="ember" />
      <Flow d="M320 250 L 320 270 L 255 270 L 255 286" />
      <Flow d="M310 308 L 330 308" />
      <Box x={500} y={176} w={120} h={48} label="LLM" sub="GROUNDED ANSWER" tone="mint" />
      <Flow d="M440 308 C 560 308, 560 260, 560 224" color={C.mint} />
    </Frame>
  );
}

function Aimo() {
  const inputs = ["Text", "Voice", "Photo", "Telegram"];
  return (
    <Frame label="Diagram: text, voice, photo and Telegram requests go to an AI agent, then a policy gate decides to order, ask a person, or stop; decisions are written to a signed, hash-chained audit log.">
      {inputs.map((t, i) => (
        <g key={t}>
          <rect x={20} y={70 + i * 58} width={86} height={38} rx={19} fill={C.node} stroke={C.line} />
          <text x={63} y={93 + i * 58} textAnchor="middle" fill={C.text} fontSize={11}>{t}</text>
          <Flow d={`M106 ${89 + i * 58} C 140 ${89 + i * 58}, 140 200, 168 200`} />
        </g>
      ))}
      <circle cx={222} cy={200} r={70} fill="url(#glow-signal)" />
      <Box x={168} y={170} w={108} h={60} label="Agent" sub="17,546 SKUS · MCP" tone="signal" />
      <Flow d="M276 200 L 316 200" />
      {/* policy gate */}
      <path d="M316 150 L 376 200 L 316 250 Z" fill={C.node} stroke={C.ember} strokeOpacity={0.7} />
      <text x={334} y={204} textAnchor="middle" fill={C.ember} fontSize={9} className="font-mono">POLICY</text>
      {[
        { y: 118, l: "Order", tone: "mint" as const },
        { y: 178, l: "Ask a person", tone: "default" as const },
        { y: 238, l: "Stop", tone: "ember" as const },
      ].map((o) => (
        <g key={o.l}>
          <Flow d={`M376 200 C 396 200, 396 ${o.y + 22}, 414 ${o.y + 22}`} />
          <Box x={414} y={o.y} w={106} h={44} label={o.l} tone={o.tone} />
        </g>
      ))}
      {/* audit chain */}
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <rect x={186 + i * 70} y={318} width={54} height={30} rx={6} fill={C.node} stroke={C.line} />
          <text x={213 + i * 70} y={337} textAnchor="middle" fill={C.mute} fontSize={8} className="font-mono">#{(i * 7919 + 3301).toString(16).slice(0, 4)}</text>
          {i < 4 && <line x1={240 + i * 70} y1={333} x2={256 + i * 70} y2={333} stroke={C.ember} strokeOpacity={0.5} />}
        </g>
      ))}
      <text x={186} y={306} fill={C.mute} fontSize={9} className="font-mono" letterSpacing="0.1em">ED25519-SIGNED · HASH-CHAINED AUDIT</text>
    </Frame>
  );
}

/* ── Compact visuals for the project index ─────────────────────────────── */

function Mini({ children, label }: { children: ReactNode; label: string }) {
  return (
    <Frame label={label} viewBox="0 0 400 200">
      {children}
    </Frame>
  );
}

function Nopea() {
  return (
    <Mini label="Diagram: a questionnaire feeds an AI-filled editable quote; rule-based cases go to a human specialist.">
      <rect x={30} y={40} width={120} height={120} rx={10} fill={C.node} stroke={C.line} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={44} y={58 + i * 24} width={i === 3 ? 50 : 92} height={8} rx={4} fill={i === 3 ? C.ember : C.line} fillOpacity={i === 3 ? 0.7 : 1} />
        </g>
      ))}
      <Flow d="M150 100 L 210 100" />
      <rect x={210} y={52} width={160} height={96} rx={10} fill={C.node} stroke={C.signal} strokeOpacity={0.6} />
      <text x={226} y={78} fill={C.paper} fontSize={11}>Quote · editable</text>
      <text x={226} y={102} fill={C.mute} fontSize={9} className="font-mono">PRODUCT · PACKAGING</text>
      <text x={226} y={130} fill={C.mint} fontSize={14} className="font-mono">€ —.— incl. VAT</text>
      <Flow d="M290 148 L 290 174" color={C.ember} />
      <text x={290} y={190} textAnchor="middle" fill={C.ember} fontSize={9} className="font-mono">→ HUMAN SPECIALIST</text>
    </Mini>
  );
}

function Gitops() {
  return (
    <Mini label="Diagram: code pushes trigger GitHub Actions, images go to GHCR, and a GitOps repo promotes them to staging and production clusters.">
      <Box x={14} y={76} w={70} h={48} label="push" sub="MAIN / TAG" />
      <Flow d="M84 100 L 108 100" />
      <Box x={108} y={76} w={80} h={48} label="Actions" sub="BUILD" tone="signal" />
      <Flow d="M188 100 L 212 100" />
      <Box x={212} y={76} w={70} h={48} label="GHCR" sub="3 IMAGES" />
      <Flow d="M282 100 C 300 100, 300 56, 318 56" />
      <Flow d="M282 100 C 300 100, 300 144, 318 144" />
      <Box x={318} y={34} w={70} h={44} label="staging" tone="mint" />
      <Box x={318} y={122} w={70} h={44} label="prod" tone="ember" />
    </Mini>
  );
}

function Tasks() {
  return (
    <Mini label="Illustration: a list of tasks being reordered by drag and drop.">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={i === 1 ? "translate(18 -4) rotate(-2 200 80)" : undefined}>
          <rect x={90} y={30 + i * 38} width={220} height={30} rx={8} fill={C.node} stroke={i === 1 ? C.ember : C.line} strokeOpacity={i === 1 ? 0.8 : 1} />
          <circle cx={108} cy={45 + i * 38} r={3} fill={i === 1 ? C.ember : C.mute} />
          <rect x={122} y={42 + i * 38} width={[110, 140, 90, 120][i]} height={6} rx={3} fill={C.line} />
          <text x={292} y={49 + i * 38} textAnchor="end" fill={C.mute} fontSize={9} className="font-mono">P{i + 1}</text>
        </g>
      ))}
    </Mini>
  );
}

function Kaggle() {
  return (
    <Mini label="Rank movement: 49th on the public leaderboard to 15th on the final private leaderboard.">
      <line x1={60} y1={150} x2={340} y2={150} stroke={C.line} />
      <circle cx={110} cy={150} r={5} fill={C.node} stroke={C.paper} strokeOpacity={0.6} />
      <circle cx={290} cy={150} r={7} fill={C.ember} />
      <path d="M118 140 C 170 60, 230 60, 282 140" fill="none" stroke={C.ember} strokeWidth={1.25} strokeDasharray="4 6" className="svg-flow" />
      <text x={110} y={120} textAnchor="middle" fill={C.text} fontSize={22} className="font-mono">#49</text>
      <text x={110} y={176} textAnchor="middle" fill={C.mute} fontSize={9} className="font-mono" letterSpacing="0.1em">PUBLIC</text>
      <text x={290} y={120} textAnchor="middle" fill={C.ember} fontSize={28} className="font-mono">#15</text>
      <text x={290} y={176} textAnchor="middle" fill={C.mute} fontSize={9} className="font-mono" letterSpacing="0.1em">PRIVATE · 0.742</text>
    </Mini>
  );
}

function Exactflow() {
  return (
    <Mini label="Illustration: a construction workflow moving through stages from draft to approval.">
      {["Draft", "Review", "Approve", "Archive"].map((s, i) => (
        <g key={s}>
          <Box x={14 + i * 96} y={76} w={80} h={48} label={s} tone={i === 2 ? "mint" : "default"} />
          {i < 3 && <Flow d={`M${94 + i * 96} 100 L ${110 + i * 96} 100`} />}
        </g>
      ))}
    </Mini>
  );
}

function Pos() {
  return (
    <Mini label="Illustration: a point-of-sale receipt with line items and a total.">
      <path d="M140 20 L260 20 L260 176 L250 184 L240 176 L230 184 L220 176 L210 184 L200 176 L190 184 L180 176 L170 184 L160 176 L150 184 L140 176 Z" fill={C.node} stroke={C.line} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={156} y={42 + i * 22} width={[60, 44, 70, 52][i]} height={6} rx={3} fill={C.line} />
          <rect x={226} y={42 + i * 22} width={20} height={6} rx={3} fill={C.line} />
        </g>
      ))}
      <line x1={156} y1={138} x2={246} y2={138} stroke={C.line} strokeDasharray="3 3" />
      <text x={156} y={158} fill={C.paper} fontSize={11}>Total</text>
      <text x={246} y={158} textAnchor="end" fill={C.ember} fontSize={11} className="font-mono">€ ——</text>
    </Mini>
  );
}

/** Shared gradient/pattern definitions — render once per page. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="var(--tint)" fillOpacity={0.06} />
          </pattern>
          <radialGradient id="glow-ember">
            <stop offset="0%" stopColor={C.ember} stopOpacity={0.35} />
            <stop offset="100%" stopColor={C.ember} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="glow-signal">
            <stop offset="0%" stopColor={C.signal} stopOpacity={0.25} />
            <stop offset="100%" stopColor={C.signal} stopOpacity={0} />
          </radialGradient>
        </defs>
    </svg>
  );
}

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  switch (kind) {
    case "agents":
      return <Agents />;
    case "rag":
      return <Rag />;
    case "aimo":
      return <Aimo />;
    case "nopea":
      return <Nopea />;
    case "gitops":
      return <Gitops />;
    case "tasks":
      return <Tasks />;
    case "kaggle":
      return <Kaggle />;
    case "exactflow":
      return <Exactflow />;
    case "pos":
      return <Pos />;
  }
}
