/// <reference types="vite/client" />

import React from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App";

// Fix lỗi import CSS trong TypeScript
import "./styles/index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);