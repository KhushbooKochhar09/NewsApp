import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV();

export const saveArticles = (articles: any[]) => {
  storage.set('cachedArticles', JSON.stringify(articles));
  storage.set('lastUpdated', Date.now().toString());
};

export const loadArticles = (): { articles: any[]; lastUpdated: number } => {
  const cached = storage.getString('cachedArticles');
  const lastUpdated = storage.getString('lastUpdated');
  return {
    articles: cached ? JSON.parse(cached) : [],
    lastUpdated: lastUpdated ? parseInt(lastUpdated, 10) : 0,
  };
};
