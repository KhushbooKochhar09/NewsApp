import axios from 'axios';

const API_KEY = 'f781f2681b024ad7bddbdb1845345294'; // replace with your NewsAPI key
const BASE_URL = 'https://newsapi.org/v2/top-headlines';

export const fetchNews = async (page: number, pageSize: number = 10) => {
  const response = await axios.get(BASE_URL, {
    params: {
      country: 'us',
      apiKey: API_KEY,
      page,
      pageSize,
    },
  });
  return response.data.articles;
};
