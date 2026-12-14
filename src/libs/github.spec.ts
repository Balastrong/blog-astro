import { afterEach, describe, expect, it, vi } from 'vitest';
import { getRepoData } from './github';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('getRepoData', () => {
  it('shares in-flight and cached requests until the repository data expires', async () => {
    vi.useFakeTimers();
    const fetch = vi.fn(async (url: string) =>
      Response.json(url.includes('/search/') ? { total_count: 42 } : { name: 'cached' })
    );
    vi.stubGlobal('fetch', fetch);
    const load = () => getRepoData('example', 'cached');
    await Promise.all([load(), load()]);
    expect((await load()).pullRequestCount).toBe(42);
    expect(fetch).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(10 * 60_000);
    await load();
    expect(fetch).toHaveBeenCalledTimes(4);
  });

  it('rejects a repository error instead of returning an invalid project', async () => {
    vi.stubEnv('GITHUB_TOKEN', '');
    const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 404 }));
    vi.stubGlobal('fetch', fetch);

    await expect(getRepoData('example', 'project')).rejects.toThrow('HTTP 404');
    await expect(getRepoData('example', 'project')).rejects.toThrow('HTTP 404');
    expect(fetch).toHaveBeenCalledTimes(4);
    expect(fetch.mock.calls[0][1].headers).not.toHaveProperty('Authorization');
  });

  it('keeps the project visible when GitHub rate-limits the pull request search', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const repoData = { name: 'project', owner: { login: 'example' } };
    vi.stubGlobal(
      'fetch',
      vi.fn()
        .mockResolvedValueOnce(Response.json(repoData))
        .mockResolvedValueOnce(new Response(null, { status: 403 }))
    );

    await expect(getRepoData('example', 'limited')).resolves.toEqual({ repoData });
  });
});
