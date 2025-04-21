import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Check for warning in useEffect that is coming from useMovies custom hook
// because we are not passing callback in dependency. This was not resolved by instructor.
// he simply commented out this feature.
