import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// AWS (S3 + CloudFront) のドメイン直下で公開するため base は "/"。
// GitHub Pages (https://<ユーザー名>.github.io/<リポジトリ名>/) 向けのビルドでは、
// .github/workflows/deploy.yml で --base=/<リポジトリ名>/ を付けて上書きしている。
// (ルーティングは HashRouter のため、リロードしても 404 にならない)
export default defineConfig({
  base: "/",
  plugins: [react()],
});
