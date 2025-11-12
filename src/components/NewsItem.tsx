import React, {memo, useCallback} from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity, Linking} from 'react-native';
import {NewsArticle} from '@types/index';
import {useTheme} from '@theme/index';
import {formatDate} from '@utils/date.utils';
import Card from './Card';

interface NewsItemProps {
  article: NewsArticle;
  onPress?: (article: NewsArticle) => void;
}

const NewsItem: React.FC<NewsItemProps> = memo(({article, onPress}) => {
  const {colors} = useTheme();

  const handlePress = useCallback(() => {
    if (onPress) {
      onPress(article);
    } else if (article.url) {
      Linking.openURL(article.url);
    }
  }, [article, onPress]);

  return (
    <Card onPress={handlePress} style={styles.card}>
      {article.urlToImage && (
        <Image source={{uri: article.urlToImage}} style={styles.image} />
      )}
      <View style={styles.content}>
        <Text style={[styles.title, {color: colors.text}]} numberOfLines={2}>
          {article.title}
        </Text>
        {article.description && (
          <Text
            style={[styles.description, {color: colors.textSecondary}]}
            numberOfLines={3}>
            {article.description}
          </Text>
        )}
        <View style={styles.footer}>
          <Text style={[styles.source, {color: colors.textSecondary}]}>
            {article.source.name}
          </Text>
          <Text style={[styles.date, {color: colors.textSecondary}]}>
            {formatDate(article.publishedAt)}
          </Text>
        </View>
      </View>
    </Card>
  );
});

NewsItem.displayName = 'NewsItem';

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 24,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  source: {
    fontSize: 12,
    fontWeight: '500',
  },
  date: {
    fontSize: 12,
  },
});

export default NewsItem;

