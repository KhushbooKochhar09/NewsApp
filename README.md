# 📰 News Reader App

A simple React Native app to read the latest news headlines.  
It uses the **NewsAPI/GNews API**, supports pagination, pull-to-refresh, and caches articles using **MMKV** for offline access.

---

## ✨ Features

- **Top Headlines** with images, titles, and descriptions  
- **Pagination** → loads more news as you scroll  
- **Pull-to-refresh** → swipe down to get fresh news  
- **Offline Caching with MMKV**  
- **Error Handling** → shows retry option if the API fails  
- **Loading Indicators**  

---

## 📸 Screenshots  

![App Screenshot](./Screenshot%202025-09-26%20at%204.23.30%20PM.png)

---

## 📂 Project Structure

```
src/
 ├─ api/
 │   └─ newsApi.ts        # API integration (GNews)
 ├─ components/
 │   ├─ NewsItem.tsx      # Single article card
 │   └─ NewsList.tsx      # FlatList with pagination + refresh
 ├─ storage/
 │   └─ storage.ts        # MMKV caching
 └─ App.tsx               # Root component
```

---

## 🔑 Setup

In **`src/api/newsApi.ts`**, replace:

```ts
const API_KEY = "YOUR_API_KEY";
```

with your own GNews/NewsAPI key.  
👉 Get one from [GNews](https://gnews.io/) or [NewsAPI](https://newsapi.org/).

---

## 📖 How It Works

- On launch → loads cached articles (if available)  
- If cache is fresh (<10 mins), shows it without API call  
- Otherwise → fetches fresh news from GNews API  
- Scroll down → loads next page of news  
- Pull down → refreshes from page 1  
- No internet / API error → shows cached data or retry button  

---

## 🚀 Future Improvements

- Add **details screen** when tapping on an article  
- **Dark mode** support  
- Infinite scroll with **skeleton loaders**  

---

## 🛠️ Tech Stack

- **React Native**  
- **GNews / NewsAPI**  
- **MMKV (for offline caching)**  
- **React Navigation**  

---

## 📄 License

This project is licensed under the **MIT License**.
