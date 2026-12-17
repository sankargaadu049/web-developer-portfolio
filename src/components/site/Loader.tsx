import { useEffect, useState } from "react";
import { STUDIO_NAME } from "@/lib/site-content";

export const SCENE_READY_EVENT = "nexora:scene-ready";
const MIN_VISIBLE_MS = 1200;
const MAX_WAIT_MS = 5000;

// Full-screen intro shown until the 3D scene has drawn (or a time cap passes).
export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const started = performance.now();
    let timer: number | undefined;
    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - started));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setDone(true), wait);
    };
    window.addEventListener(SCENE_READY_EVENT, finish, { once: true });
    const cap = window.setTimeout(finish, MAX_WAIT_MS);
    return () => {
      window.removeEventListener(SCENE_READY_EVENT, finish);
      window.clearTimeout(cap);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      data-done={done}
      data-testid="loader"
      aria-hidden={done}
      className="loader fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-background"
    >
      <p className="loader-mark font-display whitespace-nowrap text-[clamp(0.75rem,4.2vw,1.25rem)] font-extrabold tracking-[0.4em] text-bronze sm:text-2xl">
        {STUDIO_NAME}
      </p>
      <div className="h-px w-40 overflow-hidden bg-border">
        <div className="loader-bar h-full w-full bg-bronze" />
      </div>
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Loading experience</p>
    </div>
  );
}
