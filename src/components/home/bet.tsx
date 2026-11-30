// ai: written by Claude, not yet approved by Lancelot
// The approach and the bet, shown under the question (halo plan of 30 Nov 2026; atom_main.html › vision page, line 5).
import { Link } from "@tanstack/react-router";

export function Bet() {
  return (
    <section aria-labelledby="bet" className="border-b border-border">
      <div className="container-page grid gap-6 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-12 md:py-20">
        <p className="eyebrow pt-2">Our bet</p>
        <div>
          <h2 id="bet" className="text-3xl leading-tight tracking-[-0.02em] md:text-[2.5rem]">
            Curious agents at scale.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            We model curiosity as maintaining uncertainty about how the world works and seeking the
            data that resolves it. Our agents build world models, weigh them by their evidence, and
            run the experiments that teach them the most. We aim to build such agents at scale,
            accounting for the time and energy they spend learning.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Other routes to the question are welcome, as challenges led by excellent researchers, if
            their results could change one of our decisions.{" "}
            <Link to="/join/" hash="propose" className="text-foreground underline underline-offset-4">
              Propose a project
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
