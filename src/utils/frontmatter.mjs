import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';

export function readingTimeRemarkPlugin() {
  return function (tree, file) {
    const textOnPage = toString(tree);
    const readingTime = Math.ceil(getReadingTime(textOnPage).minutes);

    file.data.astro.frontmatter.readingTime = readingTime;
    file.data.astro.frontmatter.searchText = tree.children
      .filter(({ type }) => type !== 'mdxjsEsm' && type !== 'yaml')
      .map((node) => toString(node))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  };
}
