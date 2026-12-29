import { createFileRoute } from "@tanstack/react-router";

import { ProjectsOverview, Route as ProjectsRoute } from "./projects";

export const Route = createFileRoute("/projects/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Projects — Upcoming SRF CMC sessions" },
      { name: "description", content: "Explore SRF CMC projects across medical education, community initiatives, and research." },
      { property: "og:title", content: "Upcoming Projects — SRF CMC" },
      { property: "og:description", content: "Workshops, short-term projects and open sessions for students who would rather learn by trying." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  const sessions = ProjectsRoute.useLoaderData();
  return <ProjectsOverview sessions={sessions} />;
}