import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "@fontsource-variable/plus-jakarta-sans/wght.css"
import "@fontsource/ibm-plex-mono/latin-500.css"

import App from "./App"
import "./index.css"
import "./scenes.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
