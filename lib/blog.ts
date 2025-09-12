import { client } from './sanity';

export interface BlogPost {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  author: {
    name: string;
    image: any;
  };
  featured_image: any;
  excerpt: string;
  publishedAt: string;
  body: any; // Portable Text
  tags: string[];
}

const postFields = `
  _id,
  title,
  slug,
  "author": author->{name, image},
  featured_image,
  excerpt,
  publishedAt,
  body,
  tags
`;

export async function getBlogPosts(): Promise<BlogPost[]> {
  const posts = await client.fetch<BlogPost[]>(
    `*[_type == "post"] | order(publishedAt desc) {
      ${postFields}
    }`
  );
  return posts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const post = await client.fetch<BlogPost>(
    `*[_type == "post" && slug.current == $slug][0] {
      ${postFields}
    }`,
    { slug }
  );
  return post;
}
