import { createFileRoute, Outlet } from "@tanstack/react-router";

import { PageHero, PageShell, SectionLabel } from "@/components/site/PageShell";
import { SessionList } from "@/components/site/SessionList";
import { getSessions } from "@/lib/srf.functions";

export const Route = createFileRoute("/projects")({
  staticData: { sitemap: false },
  loader: () => getSessions(),
  component: () => <Outlet />,
});

export function ProjectsOverview({ sessions }: { sessions: Awaited<ReturnType<typeof getSessions>> }) {
  const medEdSessions = sessions.filter((session) => session.slug === "bls-project");
  const researchSessions = sessions.filter((session) => session.slug === "research-discourse");
  const categorizedSlugs = new Set(["bls-project", "research-discourse"]);
  const otherSessions = sessions.filter((session) => !categorizedSlugs.has(session.slug));

  return (
    <PageShell>
      <PageHero eyebrow="Project areas / live">
        Choose your <span className="text-navy/40">project.</span>
      </PageHero>

      <section className="px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <p className="max-w-2xl text-xl leading-relaxed text-navy">
            Explore medical education, community initiatives, and research projects from SRF CMC.
          </p>

          <div className="mt-16">
            <SectionLabel>PROJECT AREAS</SectionLabel>
            <div className="mt-12 space-y-16">
              <section aria-labelledby="med-ed-heading">
                <SectionLabel>01 / MED ED</SectionLabel>
                <h2 id="med-ed-heading" className="mt-4 text-3xl text-navy md:text-4xl">
                  Med Ed
                </h2>
                <div className="mt-7 max-w-2xl">
                  <SessionList
                    sessions={medEdSessions}
                    className="md:grid-cols-1"
                    cardOverrides={{
                      "bls-project": {
                        statusLabel: "SESSION 1 ENDED",
                        statusTone: "lime",
                        actionLabel: "View highlights",
                        actionHref: "https://www.instagram.com/reels/DfZr6vQIOjX/",
                        footerNote: null,
                      },
                    }}
                  />
                </div>
              </section>

              <section aria-labelledby="humanity-heading">
                <SectionLabel>02 / HUMANITY INITIATIVE</SectionLabel>
                <h2 id="humanity-heading" className="mt-4 text-3xl text-navy md:text-4xl">
                  Humanity Initiative
                </h2>
                <div className="mt-7 grid gap-6 md:grid-cols-2">
                  <ProjectNameCard id="medical-camp" title="Medical Camp" />
                </div>
              </section>

              <section aria-labelledby="research-heading">
                <SectionLabel>03 / RESEARCH</SectionLabel>
                <h2 id="research-heading" className="mt-4 text-3xl text-navy md:text-4xl">
                  Research
                </h2>
                <div className="mt-7 grid gap-6 md:grid-cols-2">
                  <ProjectNameCard id="lte-workshop" title="LTE Workshop" />
                  <SessionList sessions={researchSessions} className="contents" />
                </div>
              </section>

              {otherSessions.length > 0 ? (
                <section aria-labelledby="other-projects-heading">
                  <SectionLabel>MORE PROJECTS</SectionLabel>
                  <h2 id="other-projects-heading" className="mt-4 text-3xl text-navy md:text-4xl">
                    Other current projects
                  </h2>
                  <div className="mt-7">
                    <SessionList sessions={otherSessions} />
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function ProjectNameCard({ id, title }: { id: string; title: string }) {
  return (
    <article id={id} className="flex min-h-48 scroll-mt-24 flex-col justify-between rounded-3xl border border-navy/15 bg-card p-8">
      <span className="label-mono text-navy/60">Project</span>
      <h3 className="mt-10 text-3xl leading-tight text-navy">{title}</h3>
    </article>
  );
}
