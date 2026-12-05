import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  server: { port: 8321 },
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Literata",
      cssVariable: "--font-literata",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          {
            weight: "200 900",
            style: "normal",
            src: ["@fontsource-variable/literata/files/literata-latin-opsz-normal.woff2"],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            weight: "100 900",
            style: "normal",
            src: ["@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2"],
          },
        ],
      },
    },
  ],
});
