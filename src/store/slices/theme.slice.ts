import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {ThemeMode} from '@types/index';
import {StorageService} from '@services/storage.service';

interface ThemeState {
  mode: ThemeMode;
  loading: boolean;
}

const initialState: ThemeState = {
  mode: 'light',
  loading: false,
};

// Load theme from storage
export const loadTheme = createAsyncThunk('theme/loadTheme', async () => {
  const theme = await StorageService.getTheme();
  return theme;
});

// Set theme
export const setTheme = createAsyncThunk(
  'theme/setTheme',
  async (mode: ThemeMode) => {
    await StorageService.saveTheme(mode);
    return mode;
  },
);

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: state => {
      const newMode: ThemeMode = state.mode === 'light' ? 'dark' : 'light';
      state.mode = newMode;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadTheme.pending, state => {
        state.loading = true;
      })
      .addCase(loadTheme.fulfilled, (state, action: PayloadAction<ThemeMode>) => {
        state.loading = false;
        state.mode = action.payload;
      })
      .addCase(setTheme.fulfilled, (state, action: PayloadAction<ThemeMode>) => {
        state.mode = action.payload;
      });
  },
});

export const {toggleTheme} = themeSlice.actions;
export default themeSlice.reducer;

