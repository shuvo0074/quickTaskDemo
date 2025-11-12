import {configureStore} from '@reduxjs/toolkit';
import tasksReducer from './slices/tasks.slice';
import newsReducer from './slices/news.slice';
import themeReducer from './slices/theme.slice';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    news: newsReducer,
    theme: themeReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

