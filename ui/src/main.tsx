import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { StatusGate } from "./components/StatusPage";

const root = document.getElementById("root");
if (!root) throw new Error("#root is missing from index.html");

createRoot(root).render(
  <StrictMode>
    <StatusGate>
      <App />
    </StatusGate>
  </StrictMode>,
);
