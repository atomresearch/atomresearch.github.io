import { createFileRoute, Link } from "@tanstack/react-router";
import { MemberLinks } from "@/components/site/member-links";
import { PageHeader } from "@/components/site/section";
import { members } from "@/data/members";
import { pageUrl, staticPageMeta } from "@/lib/seo";
import { breadcrumbs, personLd } from "@/lib/structured-data";

export const Route = createFileRoute("/members/")({
  head: () => ({
    meta: staticPageMeta("/members", {
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: pageUrl("/members"),
          name: "Members - ATOM",
          mainEntity: { "@type": "ItemList", itemListElement: members.map(personLd) },
        },
        breadcrumbs([{ name: "Members", path: "/members" }]),
      ],
    }),
  }),
  component: MembersPage,
});

function MembersPage() {
  return (
    <div className="pb-16 md:pb-24">
      <PageHeader title="Members">
        <p>The people building ATOM.</p>
      </PageHeader>

      <section aria-labelledby="members-heading" className="container-page">
        <h2 id="members-heading" className="eyebrow border-b border-border-strong pb-3">
          Members &amp; Researchers
        </h2>
        <MemberGrid list={members.filter((m) => m.group !== "alumni")} />
      </section>
      {members.some((m) => m.group === "alumni") && (
        <section aria-labelledby="alumni-heading" className="container-page mt-12">
          <h2 id="alumni-heading" className="eyebrow border-b border-border-strong pb-3">
            Alumni
          </h2>
          <MemberGrid list={members.filter((m) => m.group === "alumni")} />
        </section>
      )}
    </div>
  );
}

function MemberGrid({ list }: { list: typeof members }) {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
      {list.map((m) => (
        <li key={m.id} className="flex flex-col rounded-2xl border border-border bg-card p-6">
          <div className="flex items-start gap-4 lg:flex-col">
            <img
              src={m.photo}
              alt=""
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
              className="h-20 w-20 shrink-0 rounded-2xl border border-border bg-secondary object-cover lg:h-24 lg:w-24"
            />
            <div className="min-w-0">
              <h3 id={`member-${m.id}`} className="text-[1.375rem] leading-tight">
                <Link
                  to="/members/$id/"
                  params={{ id: m.id }}
                  className="decoration-1 underline-offset-4 hover:underline"
                >
                  {m.name}
                </Link>
              </h3>
              <p className="mt-1.5 text-sm font-medium text-primary">{m.role}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{m.affiliation}</p>
            </div>
          </div>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>
          <div className="mt-4">
            <MemberLinks member={m} />
          </div>
        </li>
      ))}
    </ul>
  );
}
