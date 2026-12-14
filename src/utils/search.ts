export type SearchEntry = {
  title: string;
  url: string;
  tags: string[];
  year: string;
  text: string;
};

export function searchPosts(entries: SearchEntry[], query: string, tag: string, year: string) {
  const words = query.trim().toLowerCase().split(/\s+/);
  return entries
    .filter((entry) => {
      if (year && entry.year !== year) return false;
      if (tag && !entry.tags.includes(tag)) return false;
      const title = entry.title.toLowerCase();
      return words.every((word) =>
        title.includes(word) || entry.tags.some((t) => t.includes(word)) || entry.text.includes(word)
      );
    })
    .sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)));

  function inTitle(entry: SearchEntry) {
    const title = entry.title.toLowerCase();
    return words.every((word) => title.includes(word));
  }
}
