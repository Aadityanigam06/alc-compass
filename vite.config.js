import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

const base = process.env.GITHUB_ACTIONS === "true" ? "/alc-compass/" : "/";

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["compass-icon.svg"],
      manifest: {
        name: "Alcohol Compass",
        short_name: "Compass",
        description: "A thoughtful compass for finding nearby bottle shops.",
        theme_color: "#090d12",
        background_color: "#090d12",
        display: "standalone",
        start_url: "./",
        scope: "./",
        icons: [
          {
            src: "./compass-icon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable"
          }
        ]
      }
    })
  ]
});
