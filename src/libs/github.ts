import type { GitHubRepository } from '~/types';

const gitHubApiUrl = 'https://api.github.com/repos/';
const cache = new Map<string, { expires: number; request: ReturnType<typeof fetchRepoData> }>();

export function getRepoData(owner: string, repo: string) {
  const name = `${owner}/${repo}`;
  const cached = cache.get(name);
  if (cached && cached.expires > Date.now()) return cached.request;

  const request = fetchRepoData(name).catch((error) => {
    if (cache.get(name)?.request === request) cache.delete(name);
    throw error;
  });
  cache.set(name, { expires: Date.now() + 10 * 60_000, request });
  return request;
}

async function fetchRepoData(name: string) {
  const token = import.meta.env.GITHUB_TOKEN;
  const headers = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const [repoResponse, pullRequestResponse] = await Promise.all([
    fetch(gitHubApiUrl + name, { headers }),
    fetch(`https://api.github.com/search/issues?q=is:pr+repo:${name}+author:Balastrong&per_page=1`, { headers }),
  ]);

  if (!repoResponse.ok) {
    throw new Error(`GitHub repository ${name}: HTTP ${repoResponse.status}`);
  }

  const repoData: GitHubRepository = await repoResponse.json();
  if (!pullRequestResponse.ok) {
    console.warn(`GitHub pull requests for ${name}: HTTP ${pullRequestResponse.status}`);
    return { repoData };
  }

  const { total_count: pullRequestCount }: { total_count: number } = await pullRequestResponse.json();
  return { repoData, pullRequestCount };
}
