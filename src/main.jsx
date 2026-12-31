import { createRoot } from "react-dom/client";
import "../public/css/index.css";
import { StrictMode } from "react";
import { RouterProvider } from "react-router";
import router from "./lib/routes";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
