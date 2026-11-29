import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:4174/preview/"

export default defineConfig({
  testDir: "./tests",
  use: { baseURL },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4174 --strictPort --base /preview/",
    url: baseURL,
  },
})
