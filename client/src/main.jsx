import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";

import "./index.css";
import "./styles/darkMode.css";
import "./i18n";

import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";


createRoot(document.getElementById("root")).render(

  <StrictMode>

    <GoogleOAuthProvider
      clientId="15233295303-e3k8ah668o22t5efomvvbcge3gh10snj.apps.googleusercontent.com"
    >

      <ThemeProvider>

        <App />

      </ThemeProvider>

    </GoogleOAuthProvider>

  </StrictMode>

);