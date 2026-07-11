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
  readmeExcerpt: string | null;
  language: string | null;
  topics: string[];
  updatedAt: string | null;
};

const repoMetadataCache = new Map<string, Promise<RepoMetadata | null>>();

export async function fetchRepoMetadata(repo: string): Promise<RepoMetadata | null> {
  if (!repoMetadataCache.has(repo)) {
    repoMetadataCache.set(repo, fetchRepoMetadataUncached(repo));
  }

  return repoMetadataCache.get(repo) ?? null;
}

async function fetchRepoMetadataUncached(repo: string): Promise<RepoMetadata | null> {
  const token = process.env.GITHUB_TOKEN;
  const apiHeaders: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site"
  };
  const readmeHeaders: HeadersInit = {
    Accept: "application/vnd.github.raw+json",
    "User-Agent": "portfolio-site"
  };

  if (token) {
    apiHeaders.Authorization = `Bearer ${token}`;
    readmeHeaders.Authorization = `Bearer ${token}`;
  }

  try {
    const repoResponse = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: apiHeaders
    });

    if (!repoResponse.ok) {
      return null;
    }

    const data = (await repoResponse.json()) as GitHubRepoResponse;
    const readmeExcerpt = await fetchReadmeExcerpt(repo, readmeHeaders);

    return {
      htmlUrl: data.html_url ?? `https://github.com/${repo}`,
      description: data.description ?? null,
      readmeExcerpt,
      language: data.language ?? null,
      topics: Array.isArray(data.topics) ? data.topics : [],
      updatedAt: data.updated_at ?? null
    };
  } catch {
    return null;
  }
}

async function fetchReadmeExcerpt(repo: string, headers: HeadersInit): Promise<string | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/readme`, {
      headers
    });

    if (!response.ok) {
      return null;
    }

    const markdown = await response.text();
    return extractReadmeExcerpt(markdown);
  } catch {
    return null;
  }
}

function extractReadmeExcerpt(markdown: string): string | null {
  const lines = markdown.replaceAll("\r\n", "\n").split("\n");
  const paragraphs: string[] = [];
  let paragraph: string[] = [];
  let inCodeBlock = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line.startsWith("```") || line.startsWith("~~~")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }

    if (inCodeBlock || shouldSkipReadmeLine(line)) {
      if (paragraph.length > 0) {
        paragraphs.push(paragraph.join(" "));
        paragraph = [];
      }
      continue;
    }

    paragraph.push(line);
  }

  if (paragraph.length > 0) {
    paragraphs.push(paragraph.join(" "));
  }

  for (const candidate of paragraphs) {
    const text = cleanMarkdownText(candidate);

    if (text.length >= 24) {
      return truncateText(text, 180);
    }
  }

  return null;
}

function shouldSkipReadmeLine(line: string): boolean {
  return (
    line.length === 0 ||
    line.startsWith("#") ||
    line.startsWith("|") ||
    line.startsWith("---") ||
    line.startsWith("<!--") ||
    line.startsWith("<") ||
    line.startsWith("![") ||
    line.startsWith("[![") ||
    /^\[[^\]]+\]:/.test(line)
  );
}

function cleanMarkdownText(text: string): string {
  return text
    .replace(/!\[[^\]]*]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trim()}…`;
}
