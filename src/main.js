import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./main.scss";
import RotatingCards from "./components/RotatingCards";

const rootElement = document.getElementById("root");
createRoot(rootElement).render(
  <StrictMode>
    <RotatingCards />
  </StrictMode>,
);
