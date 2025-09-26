import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface Props {
  article: any;
}

const NewsItem: React.FC<Props> = ({ article }) => {
  return (
    <View style={styles.card}>
      {article.urlToImage && (
        <Image source={{ uri: article.urlToImage }} style={styles.image} />
      )}
      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.desc}>{article.description || 'No description'}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 8,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 6,
  },
  desc: {
    fontSize: 14,
    color: '#444',
  },
});

export default NewsItem;
