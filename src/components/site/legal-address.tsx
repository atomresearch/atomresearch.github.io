// ai: written by Claude, not yet approved by Lancelot.
import site from "@/data/site.json";

const legal = (site as { legal?: { name?: string; address?: string } }).legal ?? {};

/** The legal notice and privacy pages are published only once a postal address is set in site.json. */
export const hasLegalPages = (legal.address ?? "").trim() !== "";

/** Name and postal address of the person responsible for the site, as set in site.json (`legal`). */
export function LegalAddress() {
  const lines = (legal.address ?? "").split("\n").filter(Boolean);
  return (
    <p className="leading-relaxed">
      {legal.name}
      {lines.length ? (
        lines.map((line) => (
          <span key={line}>
            <br />
            {line}
          </span>
        ))
      ) : (
        <>
          <br />
          <span className="text-destructive">[postal address to be added in site.json]</span>
        </>
      )}
      <br />
      Email:{" "}
      <a href={`mailto:${site.email}`} className="underline underline-offset-4">
        {site.email}
      </a>
    </p>
  );
}
