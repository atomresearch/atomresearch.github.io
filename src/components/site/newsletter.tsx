import { useState, type FormEvent } from "react";
import site from "@/data/site.json";

// Newsletter sign-up, shown above the footer on every page once a Kit form ID
// is set in `site.json` (`newsletter.kitFormId`, the number in the form's
// embed code: https://app.kit.com/forms/<ID>/subscriptions).
//
// The form posts to Kit's embed endpoint, the same one Kit's own embed script
// uses: with `Accept: application/json` Kit answers in JSON, so the reader stays
// on the page and sees the result inline. Without JavaScript, or if that
// request fails, the browser posts the form natively and Kit opens in a new tab.
const kitFormId = String(
  (site as { newsletter?: { kitFormId?: string | number } }).newsletter?.kitFormId ?? "",
).trim();

export const hasNewsletter = kitFormId !== "";

const action = `https://app.kit.com/forms/${encodeURIComponent(kitFormId)}/subscriptions`;

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "done" }
  | { state: "confirm"; url: string }
  | { state: "error"; message: string };

type KitResponse = {
  status?: string;
  url?: string;
  consent?: { enabled?: boolean; url?: string } | null;
  errors?: { messages?: string[] };
};

export function Newsletter() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("referrer", document.referrer);
    data.append("host", window.location.href);
    setStatus({ state: "sending" });
    let reply: KitResponse;
    try {
      const response = await fetch(action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(response.statusText);
      reply = (await response.json()) as KitResponse;
    } catch {
      // Blocked or offline: let the browser post the form to Kit in a new tab.
      setStatus({ state: "idle" });
      form.submit();
      return;
    }
    // Kit asks some sign-ups to pass a check (spam guard, or consent if enabled).
    const checkUrl =
      reply.status === "quarantined"
        ? reply.url
        : reply.consent?.enabled
          ? reply.consent.url
          : undefined;
    if (checkUrl) {
      setStatus({ state: "confirm", url: checkUrl });
    } else if (reply.status === "success") {
      setStatus({ state: "done" });
      form.reset();
    } else {
      const message = reply.errors?.messages?.[0] ?? "Something went wrong. Please try again.";
      setStatus({ state: "error", message });
    }
  }

  const sending = status.state === "sending";

  return (
    <section
      id="subscribe"
      aria-labelledby="newsletter-title"
      className="mt-24 border-t border-border md:mt-32"
    >
      <div className="container-page grid gap-6 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-12 md:py-20">
        <p className="eyebrow pt-2">Newsletter</p>
        <div>
          <h2
            id="newsletter-title"
            className="text-3xl leading-tight tracking-[-0.02em] md:text-[2.5rem]"
          >
            Follow the work.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Occasional updates on new research, open projects and opportunities to join.
          </p>
          {status.state === "done" ? (
            <p role="status" className="mt-7 max-w-md text-base leading-relaxed">
              Almost there: check your inbox and confirm your address to finish signing up.
            </p>
          ) : (
            <form
              action={action}
              method="post"
              target="_blank"
              onSubmit={onSubmit}
              className="mt-7 flex max-w-md flex-wrap gap-3"
            >
              <input
                type="email"
                name="email_address"
                required
                autoComplete="email"
                aria-label="Email"
                placeholder="you@example.com"
                disabled={sending}
                className="h-10 min-w-0 flex-1 rounded-md border border-border bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={sending}
                className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Subscribing…" : "Subscribe"}
              </button>
            </form>
          )}
          <div aria-live="polite">
            {status.state === "confirm" && (
              <p className="mt-3 text-sm">
                One more step:{" "}
                <a
                  href={status.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  confirm your sign-up
                </a>
                .
              </p>
            )}
            {status.state === "error" && (
              <p className="mt-3 text-sm text-destructive">{status.message}</p>
            )}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
}
