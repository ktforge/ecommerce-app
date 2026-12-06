import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import AuthProvider from "./context/AuthProvider.jsx";

// BrowserRouter lets every component inside App use routes and links
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* every page can ask who's logged in */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
