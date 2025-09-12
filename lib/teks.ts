import { client } from './sanity';

export interface Tek {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  difficulty: string;
  time: string;
  description: string;
  materials: string[];
  body: any; // Portable Text
}

const tekFields = `
  _id,
  title,
  slug,
  difficulty,
  time,
  description,
  materials,
  body
`;

export async function getTeks(): Promise<Tek[]> {
  const teks = await client.fetch<Tek[]>(
    `*[_type == "tek"] | order(title asc) {
      ${tekFields}
    }`
  );
  return teks;
}

export async function getTekBySlug(slug: string): Promise<Tek | undefined> {
  const tek = await client.fetch<Tek>(
    `*[_type == "tek" && slug.current == $slug][0] {
      ${tekFields}
    }`,
    { slug }
  );
  return tek;
}
