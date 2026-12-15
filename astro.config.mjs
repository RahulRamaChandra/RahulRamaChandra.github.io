import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://rahul-ramachandran.com",
  integrations: [sitemap()],
  compressHTML: true,
});
