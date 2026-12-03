// ai: written by Claude, not yet approved by Lancelot. Rebuilt from the halo plan (Org/ai_halo_plan.html), 30 Nov 2026.
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { PageHeader, SectionHeading, Tag } from "@/components/site/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import site from "@/data/site.json";
import { staticPageMeta } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: staticPageMeta("/join", { jsonLd: breadcrumbs([{ name: "Join Us", path: "/join" }]) }),
  }),
  component: JoinPage,
});

const EMAIL = site.email;

/**
 * The application form (Tally), set in site.json › applyForm. A project is listed only while the form
 * is set and the project is marked `open`; its Apply button opens the form with the project filled in
 * (URL parameter `project`).
 */
const FORM = site.applyForm.trim();

/** The proposal form (Tally), set in site.json › proposeForm; email until it is set. */
const PROPOSE = site.proposeForm.trim() || `mailto:${site.email}?subject=${encodeURIComponent("[Project proposal] Your name")}`;

type Project = {
  title: string;
  kind: "Bet" | "Foundations" | "Challenge";
  theme: string;
  desc: string;
  target: string;
  /** Recruiting now. */
  open: boolean;
};

// Projects under way. Those marked `open` are listed under Open projects while the form is set; the
// others appear under Example projects. On 30 Nov 2026 none is recruiting (Lancelot).
const PROJECTS: Project[] = [
  {
    title: "LLM-driven structure learning",
    kind: "Bet",
    theme: "Model discovery",
    desc: "Use large language models to propose and refine the structure of world models for active inference agents, keeping an interpretable trace of every change. An existing pipeline shows promising first results, and many scientific questions remain open.",
    target: "ICML or NeurIPS 2027",
    open: false,
  },
  {
    title: "Benchmarking ATOM agents",
    kind: "Bet",
    theme: "Evaluation",
    desc: "How fast does an agent learn a world it has never seen, for the time and energy it spends, counting what its prior cost? Design the benchmark that measures it, drawing on existing reinforcement learning and world modeling benchmarks and on how children learn, and evaluate our agents and strong baselines on it.",
    target: "ICML or NeurIPS 2027",
    open: false,
  },
  {
    title: "Natural building blocks in practice",
    kind: "Bet",
    theme: "Universal world modeling",
    desc: "Develop learnable world-model building blocks that work on their own and combine into hierarchical active inference agents.",
    target: "Manuscript and code by May 2027",
    open: false,
  },
  {
    title: "Principled hierarchies",
    kind: "Foundations",
    theme: "Universal world modeling",
    desc: "How should agents learn abstract, hierarchical models of their world? This project connects hierarchical reinforcement learning, causal models, multiscale physics and hierarchical active inference, in theory and in practice.",
    target: "Submission by May 2027",
    open: false,
  },
];

const linkClass = "text-foreground underline underline-offset-4";

const GITHUB_ORG = (
  <a href={site.github} className={linkClass}>
    atomresearch GitHub organization
  </a>
);

const KINDS: { name: string; desc: ReactNode }[] = [
  {
    name: "Bet",
    desc: (
      <>
        Build and benchmark the ATOM agent: the line of agents built on our bet, starting with{" "}
        <Link to="/research/$id/" params={{ id: "pinductor" }} className={linkClass}>
          Pinductor
        </Link>
        .
      </>
    ),
  },
  {
    name: "Foundations",
    desc: "Longer-term work that informs a decision about the bet within about a year.",
  },
  {
    name: "Challenges",
    desc: "Another route to our question, evaluated on the same benchmark, that could change one of our decisions. Each runs on its own, with its own PI (who can also be its lead researcher) and its own compute; we take on a few at a time.",
  },
];

const ROLES = [
  {
    name: "Principal investigator (PI)",
    desc: "Proposes the project, recruits, supervises, and is accountable for it.",
  },
  { name: "Lead researcher", desc: "Does the work hands-on, full time, and is first author." },
  { name: "Researchers", desc: "The other hands-on contributors, typically 20 hours a week or more." },
  {
    name: "Integrity lead",
    desc: "Reviews the work for scientific rigor and can stop it. Never the PI or the lead researcher.",
  },
  {
    name: "Advisors",
    desc: "Bring expertise the project needs: they join its meetings and give feedback on the work and the paper.",
  },
];

const STEPS = [
  "Apply to an open project with the form: your CV, a few lines on why you fit, and the hours a week you can give.",
  "We review the applications and interview the people who fit best.",
  "You start with a one-month trial. After it, you are a member, listed on the Members page.",
  "When your project ends, you can stay for the next one. Alumni apply with the same form and tick the alumni box.",
];

const OFFER = [
  {
    name: "One team, one question",
    desc: (
      <>
        We work as a{" "}
        <Link to="/members/" className={linkClass}>
          team
        </Link>{" "}
        to solve one of the central open problems in AI. Our projects build on and feed into each
        other.
      </>
    ),
  },
  {
    name: "Authorship",
    desc: "The lead researcher is first author. Everyone who contributes to the end is a co-author, and every paper states who did what.",
  },
  {
    name: "Supervision",
    desc: "Supervision by your PI and project advisors, and scientific input through the weekly ATOM meetings.",
  },
  {
    name: "Weekly meetings",
    desc: "A Roundtable, where everyone shares a short update, and a Deep Dive, where one project presents its work in depth. Both optional.",
  },
  { name: "Recommendation letters", desc: "For your next position." },
  {
    name: "Open science",
    desc: <>Every project aims at a paper and open code, released in the {GITHUB_ORG}.</>,
  },
];

const FAQ = [
  {
    q: "How much time does it take?",
    a: "The lead researcher works on the project full time; other researchers typically give 20 hours a week or more.",
  },
  {
    q: "Is this remote or in person?",
    a: "Remote by default. Hosting in person in Tübingen is occasionally possible, depending on capacity and timing.",
  },
  {
    q: "Is this paid?",
    a: "Unpaid by default. Paid positions are occasionally possible, depending on funding, capacity and timing.",
  },
  {
    q: "Can I do my master's thesis with ATOM?",
    a: "Yes, when a project is recruiting: say so in your application. ETH and Tübingen students can be co-supervised in Tübingen.",
  },
  {
    q: "What do I agree to when I join?",
    a: (
      <>
        A short contributor note: authorship as above, a code of research integrity, an open
        license, confidentiality about other
        people&apos;s unpublished work, and the final code of published projects in the {GITHUB_ORG}.
      </>
    ),
  },
  {
    q: "What happens when my project ends?",
    a: "You can stay with us between projects. Once a quarter we ask who wants to stay for a next one; those who don't answer join the alumni, who keep their listing, their papers and their letters. Joining a project brings you back.",
  },
];

function mail(subject: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
}

function apply(project: string) {
  return `${FORM}${FORM.includes("?") ? "&" : "?"}project=${encodeURIComponent(project)}`;
}

const card = "rounded-2xl border border-border bg-card p-7";
const small = "text-[0.9375rem] leading-relaxed text-muted-foreground";

function Definitions({ items }: { items: { name: string; desc: ReactNode }[] }) {
  return (
    <dl className="mt-5 space-y-4">
      {items.map((item) => (
        <div key={item.name}>
          <dt className="font-medium">{item.name}</dt>
          <dd className={`mt-1 ${small}`}>{item.desc}</dd>
        </div>
      ))}
    </dl>
  );
}

function JoinPage() {
  // Only projects that take applications are listed: the form is set and the project is open.
  const listed = FORM ? PROJECTS.filter((p) => p.open) : [];
  const examples = PROJECTS.filter((p) => !listed.includes(p));

  return (
    <>
      <PageHeader title="Join us">
        <p>
          ATOM is a select group of AI researchers pursuing one question: how can we learn how any
          world like ours works, with as few resources as possible? We work in projects, each aiming
          at a paper and open code, remote and unpaid by default. Follow{" "}
          <a href={site.twitter} className={linkClass}>
            @atomresearchai
          </a>{" "}
          to hear first about new project opportunities—or{" "}
          <a href="#propose" className={linkClass}>
            propose your own
          </a>
          .
        </p>
      </PageHeader>

      <section className="container-page" aria-labelledby="projects">
        <SectionHeading
          id="projects"
          title="Open projects"
          lead={
            listed.length > 0
              ? "Join one of these projects, or propose your own below. They are the ones looking for people; many more are under way. To join one, apply with the form: your CV, a few lines on why you fit, and the hours a week you can give."
              : "None of our projects is taking new members right now, but you can propose your own."
          }
        />
        {listed.length > 0 && (
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {listed.map((p) => (
              <li key={p.title} className={`flex flex-col ${card}`}>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-xs text-primary">
                    Applications open
                  </span>
                  <Tag>{p.kind}</Tag>
                  <Tag>{p.theme}</Tag>
                </div>
                <h3 className="mt-4 text-2xl">{p.title}</h3>
                <p className={`mt-2 ${small}`}>{p.desc}</p>
                <p className="mt-3 text-sm text-muted-foreground">Target: {p.target}</p>
                <div className="mt-auto pt-6">
                  <Button asChild size="sm">
                    <a href={apply(p.title)}>
                      Apply <ArrowRight aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div
          id="propose"
          className={`${listed.length > 0 ? "mt-5" : "mt-8"} scroll-mt-24 rounded-2xl border border-dashed border-border p-7 md:p-10`}
        >
          <p className="eyebrow">Your own project</p>
          <h3 className="mt-3 text-2xl">Propose a project</h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Have a project that answers part of our question? You can propose it in two ways, or take
            both roles.
          </p>
          <div className="mt-5 grid max-w-3xl gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5">
              <h4 className="font-medium">As its principal investigator (PI)</h4>
              <p className={`mt-1.5 ${small}`}>
                If you have supervised research before: you supervise the project and are
                accountable for it. New PIs start with a trial period.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h4 className="font-medium">As its lead researcher</h4>
              <p className={`mt-1.5 ${small}`}>
                To do the work hands-on and full time, as a trained researcher or a student. New leads start with a trial period.
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            The form asks for your CV, the hours a week you can give, and a short note: what it
            would improve in our agent or our benchmark, and the result that would show it, or which of our decisions it would
            inform or could change; what it needs; and how it builds on or challenges previous ATOM
            papers. We review proposals about once a month and decide after an interview.
          </p>
          <Button asChild className="mt-6">
            <a href={PROPOSE}>
              Propose a project <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>

      <section className="container-page mt-16 md:mt-24" aria-labelledby="examples">
        <SectionHeading
          id="examples"
          title="Example projects"
          lead="A few of the many projects under way, to give an idea of what we pursue."
        />
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {examples.map((p) => (
            <li key={p.title} className={`flex flex-col ${card}`}>
              <div className="flex flex-wrap gap-2">
                <Tag>{p.kind}</Tag>
                <Tag>{p.theme}</Tag>
              </div>
              <h3 className="mt-4 text-2xl">{p.title}</h3>
              <p className={`mt-2 ${small}`}>{p.desc}</p>
              <p className="mt-3 text-sm text-muted-foreground">Target: {p.target}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-16 md:mt-24" aria-labelledby="how">
        <SectionHeading id="how" title="How projects work" />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className={card}>
            <h3 className="eyebrow">Three kinds of projects</h3>
            <Definitions items={KINDS} />
            <p className={`mt-5 border-t border-border pt-4 ${small}`}>
              Most projects pursue our bet.
            </p>
          </div>
          <div className={card}>
            <h3 className="eyebrow">Roles</h3>
            <Definitions items={ROLES} />
            <p className={`mt-5 border-t border-border pt-4 ${small}`}>
              One person can hold several roles, except the integrity lead. A project starts once its
              PI, lead researcher and integrity lead are in place.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page mt-16 md:mt-24" aria-labelledby="joining">
        <SectionHeading id="joining" title="Joining a project" />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className={card}>
            <h3 className="eyebrow">How it goes</h3>
            <ol className="mt-5 space-y-4">
              {STEPS.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="pt-0.5 font-mono text-sm text-primary" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className={small}>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className={card}>
            <h3 className="eyebrow">What members get</h3>
            <Definitions items={OFFER} />
          </div>
        </div>
      </section>

      <section className="container-page mt-16 md:mt-24">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Frequently asked questions</p>
            <h2 className="mt-3 text-3xl tracking-[-0.02em]">Questions</h2>
          </div>
          <Accordion type="single" collapsible className="w-full border-t border-border">
            {FAQ.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
            <AccordionItem value="other">
              <AccordionTrigger>Any other question?</AccordionTrigger>
              <AccordionContent>
                Email{" "}
                <a href={mail("[Question] ")} className={linkClass}>
                  {EMAIL}
                </a>{" "}
                with the subject{" "}
                <span className="font-mono text-foreground">[Question] Your subject</span>.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  );
}
