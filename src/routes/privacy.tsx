// ai: written by Claude, not yet approved by Lancelot. Draft privacy policy; check before publishing.
import { createFileRoute, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { hasLegalPages, LegalAddress } from "@/components/site/legal-address";
import { PageHeader } from "@/components/site/section";
import { staticPageMeta } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const Route = createFileRoute("/privacy")({
  beforeLoad: () => {
    if (!hasLegalPages) throw notFound();
  },
  head: () => ({
    meta: staticPageMeta("/privacy", {
      jsonLd: breadcrumbs([{ name: "Privacy", path: "/privacy" }]),
    }),
  }),
  component: PrivacyPage,
});

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed">{children}</div>
    </div>
  );
}

const link = "underline underline-offset-4 hover:text-foreground";

function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy">
        <p>How this site handles personal data. Last updated: 27 November 2026.</p>
      </PageHeader>
      <section className="container-page">
        <div className="max-w-2xl space-y-10 text-muted-foreground">
          <Block title="Who is responsible">
            <LegalAddress />
          </Block>

          <Block title="What this site does not do">
            <p>
              This site sets no cookies and uses no analytics or tracking. Its fonts are served from
              this site, not from third parties.
            </p>
          </Block>

          <Block title="Hosting">
            <p>
              The site is hosted on GitHub Pages, a service of GitHub, Inc. (USA). When you visit
              it, GitHub processes your IP address and technical data such as your browser and the
              time of the request, in order to deliver the site and keep it secure. The legal basis
              is our legitimate interest in providing the site reliably and securely (Art. 6(1)(f)
              GDPR). See{" "}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                GitHub’s privacy statement
              </a>
              .
            </p>
          </Block>

          <Block title="Newsletter">
            <p>
              If you subscribe to the newsletter, your email address is passed to Kit (kit.com,
              USA), which sends the newsletter on our behalf. Sign-up uses double opt-in: you
              confirm your address by clicking a link in an email, and Kit records the time of
              sign-up and of confirmation, and your IP address, as proof of your consent.
            </p>
            <p>
              The legal basis is your consent (Art. 6(1)(a) GDPR). You can withdraw it at any time
              through the unsubscribe link in every email, or by writing to us; your address is
              then removed from the list. See{" "}
              <a href="https://kit.com/privacy" target="_blank" rel="noreferrer" className={link}>
                Kit’s privacy policy
              </a>
              .
            </p>
          </Block>

          <Block title="Email and applications">
            <p>
              If you write to us, for example to apply to a project or to propose one, we use your
              message and the details you send to reply and to assess your application. Emails to
              our address are handled by Apple (iCloud Mail) and Google (Gmail). The legal basis is
              taking steps at your request before a possible collaboration (Art. 6(1)(b) GDPR) and
              our legitimate interest in answering you (Art. 6(1)(f) GDPR). We delete this
              information once it is no longer needed for that purpose.
            </p>
          </Block>

          <Block title="Transfers outside the EU">
            <p>
              GitHub, Kit, Apple and Google may process data in the United States. These transfers
              rely on the safeguards these providers offer under the GDPR, such as certification
              under the EU–US Data Privacy Framework or the European Commission’s standard
              contractual clauses.
            </p>
          </Block>

          <Block title="Your rights">
            <p>
              You have the right to access your data, to have it corrected or deleted, to restrict
              or object to its processing, and to receive it in a portable format (Art. 15–21 GDPR).
              Where processing is based on your consent, you can withdraw it at any time with effect
              for the future. You also have the right to lodge a complaint with a data protection
              supervisory authority, for example the State Commissioner for Data Protection and
              Freedom of Information of Baden-Württemberg.
            </p>
          </Block>
        </div>
      </section>
    </>
  );
}
