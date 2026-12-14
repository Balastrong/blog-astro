import { type YouTubePlaylistItemSnippet } from '~/types';
import { DUMMY_VIDEOS } from './youtube.mock';

const LONGFORM_PLAYLIST = 'UULF-KqnO3ez7vF-kyIQ_22rdA';

export async function getVideos(amount: number): Promise<YouTubePlaylistItemSnippet[]> {
  if (import.meta.env.DEV_NO_YOUTUBE_API === 'true') {
    return DUMMY_VIDEOS.slice(0, amount);
  }

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?key=${
        import.meta.env.YOUTUBE_API_KEY
      }&playlistId=${LONGFORM_PLAYLIST}&part=snippet&maxResults=${amount}`
    );

    if (!res.ok) throw new Error(`YouTube playlist: HTTP ${res.status}`);
    const data: { items: { snippet: YouTubePlaylistItemSnippet }[] } = await res.json();
    return data.items.map(({ snippet }) => snippet);
  } catch (error) {
    console.error(error);
  }

  return [];
}

export function getThumbnailUrl(video: YouTubePlaylistItemSnippet) {
  return `https://i3.ytimg.com/vi/${video.resourceId?.videoId}/maxresdefault.jpg`;
}

export function getVideoUrl(video: YouTubePlaylistItemSnippet | string) {
  if (typeof video === 'string') {
    return `https://www.youtube.com/watch?v=${video}`;
  }
  return `https://www.youtube.com/watch?v=${video.resourceId?.videoId}`;
}
