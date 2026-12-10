import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serve o site em /<repo>/.
  base: process.env.GITHUB_PAGES ? "/linked-task-comparison/" : "/",
});
