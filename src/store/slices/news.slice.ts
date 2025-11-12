import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {NewsArticle} from '@types/index';
import {NewsService} from '@services/news.service';

interface NewsState {
  articles: NewsArticle[];
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

const initialState: NewsState = {
  articles: [],
  loading: false,
  error: null,
  lastUpdated: null,
};

// Fetch top headlines
export const fetchTopHeadlines = createAsyncThunk(
  'news/fetchTopHeadlines',
  async (_, {rejectWithValue}) => {
    try {
      const articles = await NewsService.getTopHeadlines();
      return articles;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to fetch news',
      );
    }
  },
);

// Search news
export const searchNews = createAsyncThunk(
  'news/searchNews',
  async (query: string, {rejectWithValue}) => {
    try {
      const articles = await NewsService.searchNews(query);
      return articles;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to search news',
      );
    }
  },
);

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTopHeadlines.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchTopHeadlines.fulfilled,
        (state, action: PayloadAction<NewsArticle[]>) => {
          state.loading = false;
          state.articles = action.payload;
          state.lastUpdated = new Date().toISOString();
        },
      )
      .addCase(fetchTopHeadlines.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(searchNews.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        searchNews.fulfilled,
        (state, action: PayloadAction<NewsArticle[]>) => {
          state.loading = false;
          state.articles = action.payload;
          state.lastUpdated = new Date().toISOString();
        },
      )
      .addCase(searchNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {clearError} = newsSlice.actions;
export default newsSlice.reducer;

