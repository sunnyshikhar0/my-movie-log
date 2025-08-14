# MyMovieLog

A modern React app to search movies, view details, and track your watched list with ratings.

## Features

- Search movies using the OMDB API
- View detailed movie info and rate movies
- Add movies to your watched list
- Persist watched movies in localStorage
- Keyboard shortcuts for quick navigation (ESC to close details, Enter to focus search)
- Responsive and modern UI

## Tech Stack

- React (Create React App)
- Custom Hooks
- OMDB API
- CSS

## Project Structure

```
src/
├── App.js                # Main app component
├── StarRating.js         # Star rating UI component
├── useMovies.js          # Custom hook for fetching movies
├── useLocalStorageState.js # Custom hook for localStorage
├── useKey.js             # Custom hook for keyboard events
├── index.js              # Entry point
├── index.css             # Global styles
public/
├── index.html            # HTML template
├── manifest.json         # PWA manifest
├── favicon.ico, logo192.png, logo512.png # Icons
```

## Usage

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/my-movie-log.git
cd my-movie-log
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your OMDB API key

Create a `.env` file in the root directory and add:

```
REACT_APP_OMDB_API_KEY=your_actual_api_key_here
```

### 4. Run the app locally

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production

```bash
npm run build
```

Deploy the contents of the `build` folder to your hosting provider (Netlify, Vercel, etc.).

---

Made with ❤️ using React.