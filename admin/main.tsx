import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.css";
import "../src/App.css";
import Admin from "./Admin";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="alora">
      <Admin />
    </div>
  </StrictMode>
);