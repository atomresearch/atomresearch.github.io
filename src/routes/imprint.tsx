// ai: written by Claude, not yet approved by Lancelot. Draft legal notice; check before publishing.
import { createFileRoute, notFound } from "@tanstack/react-router";
import { hasLegalPages, LegalAddress } from "@/components/site/legal-address";
import { PageHeader } from "@/components/site/section";
import { staticPageMeta } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const Route = createFileRoute("/imprint")({
  beforeLoad: () => {
    if (!hasLegalPages) throw notFound();
  },
  head: () => ({
    meta: staticPageMeta("/imprint", {
      jsonLd: breadcrumbs([{ name: "Legal notice", path: "/imprint" }]),
    }),
  }),
  component: ImprintPage,
});

function ImprintPage() {
  return (
    <>
      <PageHeader title="Legal notice">
        <p>Impressum</p>
      </PageHeader>
      <section className="container-page">
        <div className="max-w-2xl space-y-8 text-muted-foreground">
          <div>
            <h2 className="text-2xl text-foreground">Information pursuant to § 5 DDG</h2>
            <div className="mt-3">
              <LegalAddress />
            </div>
          </div>
          <div>
            <h2 className="text-2xl text-foreground">
              Responsible for content pursuant to § 18 (2) MStV
            </h2>
            <p className="mt-3 leading-relaxed">The person named above, at the same address.</p>
          </div>
          <div>
            <h2 className="text-2xl text-foreground">About this site</h2>
            <p className="mt-3 leading-relaxed">
              ATOM Research is a group of researchers; this site presents its work and its open
              projects. Links to other websites are provided for convenience; their operators are
              responsible for their content.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
