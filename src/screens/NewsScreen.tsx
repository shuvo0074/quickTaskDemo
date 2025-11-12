import React, {useCallback, useEffect, useMemo} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
} from 'react-native';
import {useAppDispatch, useAppSelector} from '@store/hooks';
import {fetchTopHeadlines, clearError} from '@store/slices/news.slice';
import {useTheme} from '@theme/index';
import {NewsArticle} from '@types/index';
import NewsItem from '@components/NewsItem';
import EmptyState from '@components/EmptyState';
import LoadingSpinner from '@components/LoadingSpinner';

const NewsScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const {articles, loading, error} = useAppSelector(state => state.news);
  const {colors} = useTheme();

  useEffect(() => {
    dispatch(fetchTopHeadlines());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error, [
        {
          text: 'OK',
          onPress: () => dispatch(clearError()),
        },
      ]);
    }
  }, [error, dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchTopHeadlines());
  }, [dispatch]);

  const renderArticle = useCallback(
    ({item}: {item: NewsArticle}) => <NewsItem article={item} />,
    [],
  );

  const keyExtractor = useCallback(
    (item: NewsArticle, index: number) => `${item.url}-${index}`,
    [],
  );

  if (loading && articles.length === 0) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <FlatList
        data={articles}
        renderItem={renderArticle}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <EmptyState
            title="No news available"
            message="Pull to refresh or check your internet connection"
            icon="📰"
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
});

export default NewsScreen;

