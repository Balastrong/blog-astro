export type SearchEntry = {
  title: string;
  url: string;
  tags: string[];
  year: string;
  text: string;
};

export function searchTerms(query: string): string[] {
  return query.toLowerCase().match(/\S+/g) ?? [];
}

export function searchExcerpt(text: string, query: string) {
  const words = searchTerms(query);
  if (!words.length) return '';
  const lower = text.toLowerCase();
  const phrase = lower.indexOf(words.join(' '));
  const index = phrase >= 0 ? phrase : words.map((word) => lower.indexOf(word)).find((i) => i >= 0);
  if (index === undefined) return '';
  const start = index > 55 ? Math.max(index - 65, lower.lastIndexOf(' ', index - 45) + 1) : 0;
  const limit = start + 170;
  const end = text.length > limit ? text.indexOf(' ', limit) : text.length;
  const stop = end < 0 || end > limit + 24 ? limit : end;
  return (start ? '…' : '') + text.slice(start, stop).trim() + (stop < text.length ? '…' : '');
}

export function searchPosts(entries: SearchEntry[], query: string, tag: string, year: string) {
  const words = searchTerms(query);
  return entries
    .filter((entry) => {
      if (year && entry.year !== year) return false;
      if (tag && !entry.tags.includes(tag)) return false;
      const title = entry.title.toLowerCase();
      const text = entry.text.toLowerCase();
      return words.every(
        (word) => title.includes(word) || entry.tags.some((t) => t.includes(word)) || text.includes(word)
      );
    })
    .sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)));

  function inTitle(entry: SearchEntry) {
    const title = entry.title.toLowerCase();
    return words.every((word) => title.includes(word));
  }
}
