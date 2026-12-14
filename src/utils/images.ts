import type { ImageMetadata } from 'astro';
import type { Post } from '~/types';

const images = import.meta.glob<ImageMetadata>('/src/{assets,content/post}/**/*.{avif,gif,jpeg,jpg,png,svg,webp}', {
  import: 'default',
});

/** */
export const findImage = async ({ image: imagePath, id: postId }: Pick<Post, 'image' | 'id'>) => {
  if (typeof imagePath !== 'string') {
    return;
  }

  if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('/')) {
    return imagePath;
  }

  if (!imagePath.startsWith('~/assets') && !imagePath.startsWith('./')) {
    return;
  }

  let key = imagePath.replace('~/', '/src/');

  if (imagePath.startsWith('./') && !!postId) {
    const postPath = postId.split('/').slice(0, -1).join('/');
    const image = imagePath.replace('./', '');

    key = `/src/content/post/${postPath}/${image}`;
  }

  return images[key]?.();
};
