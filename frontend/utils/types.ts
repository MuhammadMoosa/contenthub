export type ArticleStatus = "draft" | "published";

export interface User {
  id: number;
  email: string;
  created_at: string;
}

export interface Article {
  id: number;
  title: string;
  content: string;
  status: ArticleStatus;
  author_id: number;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface AnalyticsSummary {
  total_articles: number;
  published: number;
  drafts: number;
  total_views: number;
}

export interface ArticleInput {
  title: string;
  content: string;
  status: ArticleStatus;
}
