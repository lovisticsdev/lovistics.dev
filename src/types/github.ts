export interface GitHubRepository {
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazerCount: number;
  forkCount: number;
  updatedAt: string;
}

export interface PortfolioRepository extends GitHubRepository {
  isFeatured: boolean;
  category: string | null;
}