import { defineConfig } from "vite";

export default defineConfig({
  devtools: false,

  resolve: {
    tsconfigPaths: true,
  },

  server: {
    port: 5173,
    strictPort: true,
    open: true,
    host: "localhost",
  },
});
