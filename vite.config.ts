import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// AWS (S3 + CloudFront) のドメイン直下で公開するため base は "/"。
// GitHub Pages のサブパス (https://<ユーザー名>.github.io/<リポジトリ名>/) で公開する場合は
// base を "/<リポジトリ名>/" に変更すること。
// (ルーティングは HashRouter のため、リロードしても 404 にならない)
export default defineConfig({
  base: "/",
  plugins: [react()],
});
