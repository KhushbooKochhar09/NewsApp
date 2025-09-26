import React, { useEffect, useState, useCallback } from 'react';
import {
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Text,
  View,
  Button,
  StyleSheet,
} from 'react-native';
import NewsItem from './NewsItem';
import { fetchNews } from '../api/newsApi';
import { saveArticles, loadArticles } from '../storage/storage';

const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

const NewsList: React.FC = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCached = useCallback(() => {
    try {
      const { articles: cached, lastUpdated } = loadArticles();
      if (cached.length > 0) {
        setArticles(cached);
        if (Date.now() - lastUpdated < CACHE_DURATION) {
          return true;
        }
      }
    } catch (e) {
      console.log('Cache read error:', e);
    }
    return false;
  }, []);

  const fetchArticles = async (reset: boolean = false, newPage: number = page) => {
    try {
      if (!reset) setLoading(true);
      setError(null);

      const data = await fetchNews(newPage);
      const updatedArticles = reset ? data : [...articles, ...data];
      setArticles(updatedArticles);
      saveArticles(updatedArticles);

      if (reset) setPage(1);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch news');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchArticles(true, 1);
  };

  const handleLoadMore = () => {
    if (!loading && !refreshing) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchArticles(false, nextPage);
    }
  };

  useEffect(() => {
    const fromCache = loadCached();
    if (!fromCache) fetchArticles(true, 1);
  }, []);

  if (loading && articles.length === 0) {
    return <ActivityIndicator style={{ flex: 1, marginTop: 50 }} size="large" />;
  }

  if (error && articles.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{error}</Text>
        <Button title="Retry" onPress={() => fetchArticles(true, 1)} />
      </View>
    );
  }

  return (
    <FlatList
      data={articles}
      renderItem={({ item }) => <NewsItem article={item} />}
      keyExtractor={(item, index) => (item.url ? item.url : String(index))}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
      ListHeaderComponent={
        <Text style={styles.header}>Top Headlines</Text> // ✅ Static Title
      }
      ListFooterComponent={
        loading && articles.length > 0 ? (
          <ActivityIndicator style={{ marginVertical: 16 }} size="small" />
        ) : null
      }
    />
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 16,
    marginHorizontal: 16,
    textAlign: 'center',
    color: '#007AFF', // iOS blue
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});


export default NewsList;
