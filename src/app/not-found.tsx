import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
          This page <span className="font-serif italic text-paper-dim">doesn&apos;t exist.</span>
        </h1>
        <p className="mt-4 text-paper-mute">If you were looking for my resume, it may not be uploaded yet.</p>
        <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-paper px-5 text-sm font-medium text-ink-950 hover:bg-paper-hover">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
