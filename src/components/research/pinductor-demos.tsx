// ai: written by Claude, not yet approved by Lancelot. Moved from the home hero (27 Nov 2026).
import { useState } from "react";
import { GridworldCanvas } from "@/components/home/gridworld-canvas";
import { cn } from "@/lib/utils";

/** The agent replaying Pinductor's demonstrations in worlds it has never seen (shown on the Pinductor page). */
export function PinductorDemos({ className }: { className?: string }) {
  const [world, setWorld] = useState("Four Rooms");

  return (
    <figure className={cn(className)}>
      <div className="bg-dots relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card sm:aspect-[16/10]">
        <GridworldCanvas className="absolute inset-0 h-full w-full" onLabel={(name) => setWorld(name)} />
        <span className="eyebrow pointer-events-none absolute top-3.5 left-4 !text-[0.65rem]">
          {world}
        </span>
      </div>
      <figcaption className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.8125rem] text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" aria-hidden="true">
            <path d="M9.5 5 1 9.5V.5Z" fill="#e5484d" />
          </svg>
          Agent
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-[3px] border-[1.5px] border-primary bg-primary/15"
            aria-hidden="true"
          />
          Field of view
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-foreground/20" aria-hidden="true" />
          Seen so far
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-[3px] border border-dashed border-foreground/40"
            aria-hidden="true"
          />
          Never seen
        </span>
        <span className="sr-only">
          Animation of an agent in worlds it has never seen, replaying demonstrations from the
          Pinductor paper: Four Rooms and Unlock, where it sees only the 3×3 window in front of it;
          Blocks World, where it sees only the stack under its gripper; and MineSweeper, where each
          click shows only the number of mines next to that cell. What it has seen builds up as it
          acts; at the end, the true state is shown.
        </span>
        <span className="w-full text-[0.75rem]">
          The paper&rsquo;s real demonstrations, in worlds where the agent sees only part of the
          state. Adapted from{" "}
          <a
            href="https://mtsfj.github.io/articles/pinductor.html"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Mathis Fajeau&rsquo;s Pinductor article
          </a>
          .
        </span>
      </figcaption>
    </figure>
  );
}
