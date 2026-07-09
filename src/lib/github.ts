type GitHubRepoResponse = {
  html_url?: string;
  description?: string | null;
  language?: string | null;
  topics?: string[];
  updated_at?: string | null;
};

export type RepoMetadata = {
  htmlUrl: string;
  description: string | null;
  language: string | null;
  topics: string[];
  updatedAt: string | null;
};

export async function fetchRepoMetadata(repo: string): Promise<RepoMetadata | null> {
  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site"
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as GitHubRepoResponse;

    return {
      htmlUrl: data.html_url ?? `https://github.com/${repo}`,
      description: data.description ?? null,
      language: data.language ?? null,
      topics: Array.isArray(data.topics) ? data.topics : [],
      updatedAt: data.updated_at ?? null
    };
  } catch {
    return null;
  }
}
