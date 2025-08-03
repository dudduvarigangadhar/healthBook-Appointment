import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/doctors": {
        target: "http://localhost:6001", // safe port backend is on
        changeOrigin: true,
        secure: false
      },
      "/appointments": {
        target: "http://localhost:6001",
        changeOrigin: true,
        secure: false
      }
    }
  }
});
