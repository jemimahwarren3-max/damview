export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: string;
  published: boolean;
  publishedAt?: string;
  createdAt: string;
}
