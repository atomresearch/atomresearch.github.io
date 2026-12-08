import { useEffect, useRef } from "react";

// The Pinductor pipeline next to the agent at work, as on the Proof of concept slide of the master
// science deck (8 Dec 2026): side by side on the research page (in place of the results figure),
// stacked in the home page's featured publication (in place of the detailed pipeline figure).
export function PinductorShowcase({ className = "", stack = false }: { className?: string; stack?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);

  // Autoplay needs the video muted before it plays; skip it when the visitor asked for reduced motion.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      return;
    }
    el.play().catch(() => {});
  }, []);

  return (
    <div className={`grid items-end gap-6 ${stack ? "" : "sm:grid-cols-2"} ${className}`}>
      <figure>
        <img
          src="/media/pinductor-pipeline-dark.jpg"
          alt="The Pinductor pipeline: a language model proposes and refines a world model written as code; filtering scores it on observations and rewards; the agent plans with it."
          className="w-full rounded-xl border border-border"
        />
        <figcaption className="mt-2 text-sm text-muted-foreground">The Pinductor pipeline</figcaption>
      </figure>
      <figure>
        <video
          ref={video}
          className="w-full cursor-pointer rounded-xl"
          poster="/media/pinductor-agent.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="The Pinductor agent in Four Rooms, Blocks World, Lava, MineSweeper and Unlock, from the paper's demonstrations. Click to pause or play."
          title="Click to pause or play"
          onClick={(e) => {
            const v = e.currentTarget;
            if (v.paused) v.play().catch(() => {});
            else v.pause();
          }}
          // Safari can stop at the end despite `loop`: restart by hand.
          onEnded={(e) => {
            const v = e.currentTarget;
            v.currentTime = 0;
            v.play().catch(() => {});
          }}
        >
          <source src="/media/pinductor-agent.mp4" type="video/mp4" />
        </video>
        <figcaption className="mt-2 text-sm text-muted-foreground">
          The paper's demonstrations; animation adapted from{" "}
          <a href="https://mtsfj.github.io/articles/pinductor.html" className="underline underline-offset-2">
            Mathis Fajeau's Pinductor article
          </a>
        </figcaption>
      </figure>
    </div>
  );
}
