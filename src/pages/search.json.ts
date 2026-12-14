import { fetchPosts } from '~/utils/blog';
import { getPermalink } from '~/utils/permalinks';
import type { SearchEntry } from '~/utils/search';

export async function GET() {
  const posts = await fetchPosts('en');
  const entries: SearchEntry[] = posts.map(({ title, description, permalink, tags, publishDate, searchText }) => ({
    title,
    url: getPermalink(permalink, 'post'),
    tags: tags ?? [],
    year: String(publishDate.getUTCFullYear()),
    text: `${description ?? ''} ${searchText}`.toLowerCase(),
  }));
  return Response.json(entries);
}
