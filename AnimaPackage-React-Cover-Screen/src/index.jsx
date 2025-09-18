import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { DesktopScreenScreen } from "./screens/DesktopScreenScreen";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <DesktopScreenScreen />
  </StrictMode>,
);
