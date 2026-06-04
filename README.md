# 🎬 WhatchNow

A responsive movie discovery web app that lets users explore popular, trending, and most anticipated movies — and build their personal watchlist using the Trakt API.

---

## 📸 Preview
![WhatchNow Demo](./src/assets/whatchnow-demo.gif)

---

## ✨ Features

- 🔥 Browse **Popular**, **Trending**, and **Most Anticipated** movies
- 🔍 **Search** any movie by name with paginated results
- ❤️ **Add/Remove** movies to personal watchlist instantly
- 📄 **Pagination** — 12 movies per page with smart prev/next controls
- 🖼️ **Fallback poster** for movies with no available image
- 🧭 **Active navigation** highlighting based on current page
- 💾 Watchlist persisted using **Local Storage** — survives page refresh
- 📱 Fully **responsive** across all devices

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js |
| Styling | Tailwind CSS + DaisyUI  |
| API | Trakt API + OMDB API |
| Storage | Local Storage |

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/rakeshbhati-dev/whatchnow.git

# Navigate to project directory
cd whatchnow

# Install dependencies
npm install

# Start development server
npm run dev
```

> **Note:** You'll need a [Trakt API](https://trakt.tv/oauth/applications) and [OMDB API](https://www.omdbapi.com/apikey.aspx) key. Create a `.env` file and add:
> ```
> VITE_OMDB_KEY=your_omdb_key
> VITE_OMDB_API=omdb_base_url
> VITE_TRAKT_KEY=your_trakt_key
> VITE_TRAKT_API=trakt_base_url
> ```

---

## 📱 Pages Overview

| Page | Description |
|------|-------------|
| My Watchlist | Personal saved movies, persisted in Local Storage |
| Popular Movies | Currently popular movies via Trakt API |
| Trending Movies | Real-time trending movies |
| Most Anticipated | Upcoming highly anticipated releases |
| Search Results | Paginated search results for any query |

---

## 🔮 Future Improvements

- [ ] Movie detail page with cast and ratings
- [ ] Filter by genre

---

## 👨‍💻 Author

**Rakesh Bhati**
- Portfolio: [rakeshbhati.netlify.app](https://rakeshbhati.netlify.app)
- GitHub: [@rakeshbhati-dev](https://github.com/rakeshbhati-dev)
- Email: rakeshbhati.dev@gmail.com
