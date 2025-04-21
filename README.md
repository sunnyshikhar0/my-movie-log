# MyMovieLog Project Structure & Workflow

This is a React movie application that allows users to search for movies, view details, and keep track of watched movies with ratings.

## Project Structure

### Main Components

- **App.js**: Main container component
- **Custom Hooks**:
  - useMovies.js: Handles fetching movie data from API
  - useLocalStorageState.js: Persists state in localStorage
  - useKey.js: Manages keyboard event listeners

### Component Hierarchy

```
App
├── NavBar
│   ├── Logo
│   ├── Search (stateful)
│   └── NumResults
└── Main
    ├── Box (left - search results)
    │   └── MovieList or Loader or ErrorMessage
    └── Box (right - watched movies or details)
        ├── MovieDetails (when movie selected)
        │   └── StarRating
        └── OR
            ├── WatchedSummary
            └── WatchedMoviesList

```

## Application Workflow

1. **Search Movies**:

   - User enters movie title in search box
   - Added search debouncing with setTimeout to reduce API calls
   - Results display in left box

2. **View Movie Details**:

   - User clicks a movie from search results
   - Details fetched from API and displayed in right box
   - User can rate the movie (using StarRating component)

3. **Add to Watched List**:

   - After rating, user can add movie to watched list
   - Added movies persist in localStorage
   - User returns to watched list view

4. **Manage Watched Movies**:

   - Right box displays watched movies list and statistics
   - User can delete movies from watched list
   - Summary shows average ratings and runtime

5. **Navigation Features**:
   - Press ESC to close movie details
   - Press Enter to focus search field
   - Toggle boxes open/closed with +/- buttons

The project uses React patterns like component composition, custom hooks for reusable logic, and separates components by responsibility (presentational vs. stateful components).

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
