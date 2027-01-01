import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site: "https://shenlab.ai",
  vite: { plugins: [tailwind()] },
});
