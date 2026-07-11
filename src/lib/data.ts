import { z } from "zod";
import portfolioJson from "../data/portfolio.json";
import { fetchRepoMetadata } from "./github";

const nonEmpty = z.string().min(1);

const profileSchema = z.object({
  name: nonEmpty,
  handle: nonEmpty,
  affiliation: nonEmpty,
  grade: nonEmpty,
  major: nonEmpty,
  desiredRoles: z.array(nonEmpty).min(1),
  strengths: z.array(nonEmpty).min(1),
  headline: nonEmpty,
  summary: nonEmpty,
  githubUrl: z.string().url(),
  contactUrl: z.string().regex(/^mailto:\S+$/),
  fitlogUrl: z.string().url()
});

const skillSchema = z.object({
  name: nonEmpty,
  category: nonEmpty,
  usage: nonEmpty,
  experienceType: nonEmpty
});

const problemSolvingSchema = z.object({
  problem: nonEmpty,
  cause: nonEmpty,
  alternatives: z.array(nonEmpty).min(2),
  decision: nonEmpty,
  result: nonEmpty,
  nextStep: nonEmpty
});

const fitlogSchema = z.object({
  id: z.literal("fitlog"),
  title: nonEmpty,
  summary: nonEmpty,
  background: nonEmpty,
  liveUrl: z.string().url(),
  repo: z.string().regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/),
  role: nonEmpty,
  features: z.array(nonEmpty).min(1),
  technologyChoices: z.array(z.object({ name: nonEmpty, reason: nonEmpty })).min(1),
  architecture: z.array(nonEmpty).min(3),
  apiAreas: z.array(nonEmpty).min(1),
  apiTodo: nonEmpty,
  ingenuity: z.array(nonEmpty).min(1),
  problemSolving: problemSolvingSchema,
  improvements: z.array(nonEmpty).min(1),
  images: z.array(z.object({ src: nonEmpty, alt: nonEmpty, caption: nonEmpty.optional() }))
});

const experienceSchema = z.object({
  id: z.literal("nutmeg"),
  organization: nonEmpty,
  period: nonEmpty,
  role: nonEmpty,
  summary: nonEmpty,
  work: z.array(nonEmpty).min(1),
  team: nonEmpty,
  decisions: z.array(nonEmpty).min(1),
  learning: nonEmpty,
  disclosure: nonEmpty
});

const workExperienceSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  organization: nonEmpty,
  type: nonEmpty,
  period: nonEmpty,
  summary: nonEmpty,
  highlights: z.array(nonEmpty).min(1),
  technologies: z.array(nonEmpty).default([]),
  url: z.string().url().nullable().default(null)
});

const researchSchema = z.object({
  title: nonEmpty,
  background: nonEmpty,
  purpose: nonEmpty,
  flow: z.array(nonEmpty).min(1),
  questions: z.array(nonEmpty).min(1)
});

const otherProjectSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  title: nonEmpty,
  summary: nonEmpty,
  background: nonEmpty,
  technologies: z.array(nonEmpty).min(1),
  period: nonEmpty,
  developmentType: nonEmpty,
  role: nonEmpty,
  repo: z.string().regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/),
  liveUrl: z.string().url().nullable(),
  ingenuity: nonEmpty,
  challenge: nonEmpty,
  nextStep: nonEmpty,
  images: z.array(z.object({ src: nonEmpty, alt: nonEmpty, caption: nonEmpty.optional() }))
});

export const portfolioSchema = z
  .object({
    profile: profileSchema,
    skills: z.array(skillSchema).min(1),
    fitlog: fitlogSchema,
    workExperiences: z.array(workExperienceSchema).min(1),
    experiences: z.array(experienceSchema).min(1),
    research: researchSchema,
    otherProjects: z.array(otherProjectSchema)
  })
  .superRefine((data, context) => {
    const ids = [
      data.fitlog.id,
      ...data.workExperiences.map(({ id }) => id),
      ...data.experiences.map(({ id }) => id),
      ...data.otherProjects.map(({ id }) => id)
    ];
    if (new Set(ids).size !== ids.length) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["workExperiences"],
        message: "IDが重複しています"
      });
    }
    if (data.profile.fitlogUrl !== data.fitlog.liveUrl) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["profile", "fitlogUrl"],
        message: "FitLogのURLが一致していません"
      });
    }
  });

export type PortfolioData = z.infer<typeof portfolioSchema>;
export type ExperienceData = z.infer<typeof experienceSchema>;
export type WorkExperienceData = z.infer<typeof workExperienceSchema>;
export type OtherProjectData = z.infer<typeof otherProjectSchema>;

export function validateLocalData(): PortfolioData {
  return portfolioSchema.parse(portfolioJson);
}

export async function getPortfolioData() {
  const portfolio = validateLocalData();
  const [fitlogMetadata, ...projectMetadata] = await Promise.all([
    fetchRepoMetadata(portfolio.fitlog.repo),
    ...portfolio.otherProjects.map((project) => fetchRepoMetadata(project.repo))
  ]);

  return {
    ...portfolio,
    fitlog: {
      ...portfolio.fitlog,
      githubUrl: fitlogMetadata?.htmlUrl ?? `https://github.com/${portfolio.fitlog.repo}`,
      githubUpdatedAt: fitlogMetadata?.updatedAt ?? null
    },
    otherProjects: portfolio.otherProjects.map((project, index) => ({
      ...project,
      githubUrl: projectMetadata[index]?.htmlUrl ?? `https://github.com/${project.repo}`,
      githubLanguage: projectMetadata[index]?.language ?? null,
      githubUpdatedAt: projectMetadata[index]?.updatedAt ?? null
    }))
  };
}
