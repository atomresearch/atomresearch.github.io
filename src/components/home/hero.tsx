import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

// Hero video (30 Nov 2026): nine free Pexels clips cut into one 21.2 s square loop, in this order
// (pexels.com/video/<id>): 7003166, 6209226 (Yan Krukau), 8909675, 8779714, 34584106, 39079750,
// 3196565 (Pressmaster; cut before the diaper shows), 6622837, 4625824 (Pavel Danilyuk).
// Pexels licence: free use, no attribution required. (Clips of the Pinductor agent were tried in between and
// dropped the same day: toy worlds look small next to real footage. The toddler on the hill was dropped too.)
const VIDEO_LABEL =
  "Children exploring: a toddler testing an egg, a baby examining a toy, a hand reaching for a red cap, a baby turning over blocks, a hand among leaves, a baby reaching for toys outdoors, a baby crawling, a baby studying a bead-maze toy, and a toddler holding out what she found.";

// TODO(human): where the video goes on phones (one line). See the note in the chat.
const PHONE_PLACEMENT = "";

export function Hero() {
  const video = useRef<HTMLVideoElement>(null);

  // Autoplay needs the video muted before it plays; React sets `muted` as a property, so set it
  // here too and start playback, unless the visitor asked for reduced motion (then the still shows).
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
    <section className="border-b border-border">
      <div className="container-page grid items-center gap-10 pt-14 pb-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14 lg:pt-24 lg:pb-28">
        <div>
          <p className="eyebrow animate-rise">ATOM Research</p>
          <h1 className="animate-rise mt-5 text-[2.3rem] leading-[1.08] tracking-[-0.03em] [animation-delay:60ms] sm:text-5xl lg:text-[3.4rem]">
            How can we learn how any world like ours works, with as few resources as possible?
          </h1>
          <p className="animate-rise mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground [animation-delay:120ms] md:text-xl md:leading-relaxed">
            ATOM is a select group of AI researchers pursuing this question.
          </p>
          <div className="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:180ms]">
            <Button asChild>
              <Link to="/research/">
                Our Research <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/join/">Join us</Link>
            </Button>
          </div>
        </div>
        <figure className={`animate-rise [animation-delay:240ms] ${PHONE_PLACEMENT}`}>
          <video
            ref={video}
            className="aspect-square w-full cursor-pointer rounded-2xl object-cover motion-reduce:hidden"
            poster="/media/hero-explore.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${VIDEO_LABEL} Click to pause or play.`}
            title="Click to pause or play"
            onClick={(e) => {
              const v = e.currentTarget;
              if (v.paused) v.play().catch(() => {});
              else v.pause();
            }}
          >
            <source src="/media/hero-explore.webm" type="video/webm" />
            <source src="/media/hero-explore.mp4" type="video/mp4" />
          </video>
          <img
            src="/media/hero-explore.jpg"
            alt={VIDEO_LABEL}
            className="hidden aspect-square w-full rounded-2xl object-cover motion-reduce:block"
          />
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Children are the most efficient learners we know.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
