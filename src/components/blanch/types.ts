export type Tech = { label: string; value: string };

export type Project = {
  id: string;
  title: string;
  description: string;
  status?: string;
  visual?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  tags?: string[];
  tech?: Tech[];
  order: number;
  relatedPostIds?: string[];
};

export type Service = {
  id: string;
  title: string;
  description: string;
  order: number;
  tags?: string[];
};

export type Certification = {
  id: string;
  name: string;
  icon?: string;
  order: number;
  issuer?: string;
  date?: string;
  credentialId?: string;
  badge?: string;
};

export type SecondaryProject = {
  id: string;
  name: string;
  description?: string;
  details?: string;
  link?: string;
  tech?: string[];
  relatedPostIds?: string[];
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  category: string;
  createdAt: string;
  published: boolean;
  featured?: boolean;
  keywords?: string[];
  readingTime?: number;
  wordCount?: number;
  series?: string | null;
  seriesOrder?: number | null;
  seriesPartTitle?: string | null;
};
