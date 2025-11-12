import {NewsResponse, NewsArticle} from '@types/index';
import {ENV} from '@config/env';

export class NewsService {
  private static buildUrl(endpoint: string, params?: Record<string, string>): string {
    const url = new URL(`${ENV.NEWS_API_BASE_URL}${endpoint}`);
    url.searchParams.append('apiKey', ENV.NEWS_API_KEY);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }
    return url.toString();
  }

  static async getTopHeadlines(
    country: string = 'us',
    category?: string,
  ): Promise<NewsArticle[]> {
    try {
      const params: Record<string, string> = {country};
      if (category) {
        params.category = category;
      }

      const url = this.buildUrl('/top-headlines', params);
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`);
      }

      const data: NewsResponse = await response.json();
      return data.articles || [];
    } catch (error) {
      console.error('Error fetching news:', error);
      throw error;
    }
  }

  static async searchNews(query: string): Promise<NewsArticle[]> {
    try {
      const url = this.buildUrl('/everything', {q: query});
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`);
      }

      const data: NewsResponse = await response.json();
      return data.articles || [];
    } catch (error) {
      console.error('Error searching news:', error);
      throw error;
    }
  }
}

