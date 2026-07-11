import { z } from "zod";
import siteJson from "../data/site.json";
import projectsJson from "../data/projects.json";
import { fetchRepoMetadata } from "./github";

const strengthSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1)
});

const timelineItemSchema = z.object({
  period: z.string().min(1),
  title: z.string().min(1),
  organization: z.string().min(1).optional(),
  body: z.string().min(1)
});

const researchSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  keywords: z.array(z.string().min(1)).default([])
});

const skillGroupSchema = z.object({
  title: z.string().min(1),
  items: z.array(z.string().min(1)).min(1)
});

const profileFactSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1)
});

const siteSchema = z.object({
  $schema: z.string().optional(),
  name: z.string().min(1),
  handle: z.string().min(1),
  role: z.string().min(1),
  headline: z.string().min(1),
  status: z.string().min(1),
  intro: z.string().min(1),
  location: z.string().optional(),
  githubUrl: z.string().url(),
  contactUrl: z.string().min(1).optional(),
  contactLabel: z.string().min(1).optional(),
  resumeUrl: z.union([z.string().url(), z.string().regex(/^\/\S+$/)]).nullable().default(null),
  resumeLabel: z.string().min(1).optional(),
  focusAreas: z.array(z.string().min(1)).min(1),
  profileFacts: z.array(profileFactSchema).default([]),
  research: researchSchema.optional(),
  skillGroups: z.array(skillGroupSchema).default([]),
  timeline: z.array(timelineItemSchema).default([]),
  strengths: z.array(strengthSchema).min(1)
});

const projectImageSchema = z.object({
  src: z.string().regex(/^\/projects\/[a-z0-9][a-z0-9-]*\/\S+$/),
  alt: z.string().min(1),
  caption: z.string().min(1).optional()
});

const projectCaseStudySchema = z.object({
  challenge: z.string().min(1),
  implementation: z.string().min(1),
  outcome: z.string().min(1)
});

const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  repo: z.string().regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/),
  liveUrl: z.string().url().nullable(),
  tags: z.array(z.string().min(1)).min(1),
  role: z.string().min(1),
  period: z.string().min(1),
  status: z.string().min(1),
  primary: z.boolean().default(false),
  images: z.array(projectImageSchema).default([]),
  caseStudy: projectCaseStudySchema,
  order: z.number(),
  featured: z.boolean(),
  draft: z.boolean()
});

const projectsSchema = z
  .object({
    $schema: z.string().optional(),
    projects: z.array(projectSchema)
  })
  .superRefine(({ projects }, context) => {
    const primaryProjects = projects.filter((project) => project.primary);

    if (primaryProjects.length > 1) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["projects"],
        message: "primary を true にできる作品は1件までです"
      });
    }
  });

export type SiteData = z.infer<typeof siteSchema>;
export type ProjectData = z.infer<typeof projectSchema>;

export type EnrichedProject = ProjectData & {
  githubUrl: string;
  githubDescription: string | null;
  githubReadmeExcerpt: string | null;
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
    .sort((a, b) => Number(b.primary) - Number(a.primary) || a.order - b.order);

  const enrichedProjects = await Promise.all(
    projects.map(async (project) => {
      const metadata = await fetchRepoMetadata(project.repo);

      return {
        ...project,
        githubUrl: metadata?.htmlUrl ?? `https://github.com/${project.repo}`,
        githubDescription: metadata?.description ?? null,
        githubReadmeExcerpt: metadata?.readmeExcerpt ?? null,
        githubLanguage: metadata?.language ?? null,
        githubTopics: metadata?.topics ?? [],
        githubUpdatedAt: metadata?.updatedAt ?? null,
        metadataAvailable: Boolean(metadata)
      } satisfies EnrichedProject;
    })
  );

  return { site, projects: enrichedProjects };
}
