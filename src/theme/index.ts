import {useAppSelector} from '@store/hooks';
import {lightColors, darkColors, Colors} from './colors';

export const useTheme = () => {
  const themeMode = useAppSelector(state => state.theme.mode);
  const colors: Colors = themeMode === 'dark' ? darkColors : lightColors;

  return {
    mode: themeMode,
    colors,
    isDark: themeMode === 'dark',
  };
};

