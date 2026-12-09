import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// AWS (S3 + CloudFront) のドメイン直下で公開するため base は "/"。
// (ルーティングは HashRouter のため、リロードしても 404 にならない)
export default defineConfig({
  base: "/",
  plugins: [react()],
});
