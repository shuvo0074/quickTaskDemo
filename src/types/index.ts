export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  reminderDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewsArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

export type ThemeMode = 'light' | 'dark';

export type RootStackParamList = {
  MainTabs: undefined;
  TaskDetail: { taskId: string } | undefined;
  AddTask: undefined;
  EditTask: { taskId: string };
};

export type MainTabParamList = {
  Tasks: undefined;
  News: undefined;
  Profile: undefined;
};

