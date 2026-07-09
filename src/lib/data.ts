import { z } from "zod";
import siteJson from "../data/site.json";
import projectsJson from "../data/projects.json";
import { fetchRepoMetadata } from "./github";

const strengthSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1)
});

const siteSchema = z.object({
  $schema: z.string().optional(),
  name: z.string().min(1),
  handle: z.string().min(1),
  role: z.string().min(1),
  status: z.string().min(1),
  intro: z.string().min(1),
  location: z.string().optional(),
  githubUrl: z.string().url(),
  contactUrl: z.string().min(1).optional(),
  contactLabel: z.string().min(1).optional(),
  focusAreas: z.array(z.string().min(1)).min(1),
  strengths: z.array(strengthSchema).min(1)
});

const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  repo: z.string().regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/),
  liveUrl: z.string().url().nullable(),
  tags: z.array(z.string().min(1)).min(1),
  order: z.number(),
  featured: z.boolean(),
  draft: z.boolean()
});

const projectsSchema = z.object({
  $schema: z.string().optional(),
  projects: z.array(projectSchema)
});

export type SiteData = z.infer<typeof siteSchema>;
export type ProjectData = z.infer<typeof projectSchema>;

export type EnrichedProject = ProjectData & {
  githubUrl: string;
  githubDescription: string | null;
  githubLanguage: string | null;
  githubTopics: string[];
  githubUpdatedAt: string | null;
  metadataAvailable: boolean;
};

export function loadSiteData(): SiteData {
  return siteSchema.parse(siteJson);
}

export function loadProjectData(): ProjectData[] {
  return projectsSchema.parse(projectsJson).projects;
}

export function validateLocalData() {
  return {
    site: loadSiteData(),
    projects: loadProjectData()
  };
}

export async function getPortfolioData() {
  const site = loadSiteData();
  const projects = loadProjectData()
    .filter((project) => project.featured && !project.draft)
    .sort((a, b) => a.order - b.order);

  const enrichedProjects = await Promise.all(
    projects.map(async (project) => {
      const metadata = await fetchRepoMetadata(project.repo);

      return {
        ...project,
        githubUrl: metadata?.htmlUrl ?? `https://github.com/${project.repo}`,
        githubDescription: metadata?.description ?? null,
        githubLanguage: metadata?.language ?? null,
        githubTopics: metadata?.topics ?? [],
        githubUpdatedAt: metadata?.updatedAt ?? null,
        metadataAvailable: Boolean(metadata)
      } satisfies EnrichedProject;
    })
  );

  return { site, projects: enrichedProjects };
}
