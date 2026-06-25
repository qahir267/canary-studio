"use client";

import { Button } from "@/components/ui";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <div className="max-w-lg rounded-[28px] border border-rose-300/20 bg-rose-300/10 p-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200">System Error</p>
        <h1 className="mt-3 text-2xl font-semibold text-white">The workspace hit an unexpected state.</h1>
        <p className="mt-4 text-sm leading-6 text-white/70">{error.message}</p>
        <Button onClick={reset} variant="secondary" className="mt-5">
          Try again
        </Button>
      </div>
    </div>
  );
}
