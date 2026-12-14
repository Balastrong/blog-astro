import { getAsset, getBlogPermalink, getContactPermalink, getPermalink } from '../utils/permalinks';

export * from './projects';
export * from './speaking.ts';
export * from './tanstack';

export const youTubeChannelUrl = 'https://www.youtube.com/@DevLeonardo';
export const youTubeChannelUrlSubscribe = youTubeChannelUrl + '?sub_confirmation=1';
export const twitterUrl = 'https://twitter.com/balastrong';
export const linkedinUrl = 'https://www.linkedin.com/in/leonardo-montini/';
export const blueskyUrl = 'https://bsky.app/profile/leonardomontini.dev';

export const headerData = {
  links: [
    {
      text: 'Blog',
      icon: 'tabler:article',
      href: getBlogPermalink(),
    },
    {
      text: 'Open Source',
      links: [
        {
          text: 'Contributions',
          icon: 'tabler:git-pull-request',
          href: getPermalink('/contributions'),
        },
        {
          text: 'My Projects',
          icon: 'tabler:code',
          href: getPermalink('/projects'),
        },
        {
          text: 'Community Projects',
          icon: 'tabler:users',
          href: getPermalink('/community-projects'),
        },
      ],
    },
    {
      text: 'TanStack',
      icon: 'tabler:stack-2',
      href: getPermalink('/tanstack'),
    },
    {
      text: 'Speaking',
      icon: 'tabler:microphone',
      href: getPermalink('/speaking'),
    },
  ],
  actions: [{ type: 'button', text: 'Contact', href: getContactPermalink() }],
};

export const footerData = {
  links: [
    ...headerData.links.flatMap((link) => link.links ?? (link.href ? [{ text: link.text, href: link.href }] : [])),
    ...headerData.actions,
  ],
  socialLinks: [
    { ariaLabel: 'YouTube', icon: 'tabler:brand-youtube', href: youTubeChannelUrlSubscribe },
    { ariaLabel: 'Bluesky', icon: 'tabler:brand-bluesky', href: blueskyUrl },
    { ariaLabel: 'Linkedin', icon: 'tabler:brand-linkedin', href: linkedinUrl },
    { ariaLabel: 'Discord', icon: 'tabler:brand-discord', href: 'https://discord.gg/bqwyEa6We6' },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/Balastrong' },
    { ariaLabel: 'Twitter', icon: 'tabler:brand-twitter', href: twitterUrl },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
  ],
};

export const seriesNames = {
  'copilot-x': 'Copilot X',
  'tanstack-router': 'TanStack Router',
};
