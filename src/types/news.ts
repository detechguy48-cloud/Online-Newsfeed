export type Category =
'World' |
'Business' |
'Technology' |
'Politics' |
'Health' |
'Entertainment';

export interface Author {
  id: string;
  name: string;
  avatarUrl?: string;
  role?: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: Category;
  author: Author;
  publishedAt: string;
  imageUrl: string;
  readTimeMinutes: number;
  isBreaking?: boolean;
  isFeatured?: boolean;
  tags: string[];
}