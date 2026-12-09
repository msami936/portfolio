"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-0.04em]">An unexpected error occurred.</h1>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex h-11 items-center rounded-full bg-paper px-5 text-sm font-medium text-ink-950 hover:bg-paper-hover"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
