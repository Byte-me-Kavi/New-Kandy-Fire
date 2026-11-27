"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const MIN_VISIBLE_MS = 550;
const MAX_VISIBLE_MS = 2500;

/**
 * Full-page loader shown only on the first hard load.
 * The page renders underneath it (no blocking), and the sheet lifts away
 * once the window has loaded. Pure CSS fallback in globals.css hides it
 * after 3.5s even if JS fails.
 */
export default function InitialLoader() {
  const [state, setState] = useState<"loading" | "done" | "gone">("loading");

  useEffect(() => {
    const started = performance.now();
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - started));
      window.setTimeout(() => setState("done"), wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const cap = window.setTimeout(finish, MAX_VISIBLE_MS);

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(cap);
    };
  }, []);

  useEffect(() => {
    if (state !== "done") return;
    const t = window.setTimeout(() => setState("gone"), 450);
    return () => window.clearTimeout(t);
  }, [state]);

  if (state === "gone") return null;

  return (
    <div
      className="nkf-loader fixed inset-0 z-[100] flex items-center justify-center bg-canvas"
      data-state={state}
      role="status"
      aria-label="Loading New Kandy Fire"
    >
      <div className="flex w-[220px] flex-col items-center">
        <Image
          src="/images/logo-no-bg.png"
          alt="New Kandy Fire"
          width={1406}
          height={399}
          priority
          className="h-auto w-full"
        />
        <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-line">
          <div className="nkf-fill h-full w-full bg-brand" />
        </div>
      </div>
    </div>
  );
}
