import type { GitHubRepository } from '~/types';

const gitHubApiUrl = 'https://api.github.com/repos/';

export async function getRepoData(owner: string, repo: string) {
  const token = import.meta.env.GITHUB_TOKEN;
  const headers = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const name = `${owner}/${repo}`;
  const [repoResponse, pullRequestResponse] = await Promise.all([
    fetch(gitHubApiUrl + name, { headers }),
    fetch(`https://api.github.com/search/issues?q=is:pr+repo:${name}+author:Balastrong`, { headers }),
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
