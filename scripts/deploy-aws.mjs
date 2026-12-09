// dist/ を S3 にアップロードし、CloudFront のキャッシュを削除する。
// 使い方 (先に npm run build を実行しておくこと):
//   AWS_S3_BUCKET=<バケット名> CLOUDFRONT_DISTRIBUTION_ID=<ディストリビューションID> npm run deploy:aws
// PowerShell の場合:
//   $env:AWS_S3_BUCKET="<バケット名>"; $env:CLOUDFRONT_DISTRIBUTION_ID="<ID>"; npm run deploy:aws
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const bucket = process.env.AWS_S3_BUCKET;
const distributionId = process.env.CLOUDFRONT_DISTRIBUTION_ID;

if (!bucket) {
  console.error("AWS_S3_BUCKET が設定されていません。");
  process.exit(1);
}
if (!existsSync("dist/index.html")) {
  console.error("dist/ がありません。先に npm run build を実行してください。");
  process.exit(1);
}

const aws = (...args) => execFileSync("aws", args, { stdio: "inherit", shell: process.platform === "win32" });

// assets/ はファイル名にハッシュが付くので長期キャッシュ、index.html は常に最新を取得させる
aws("s3", "sync", "dist/", `s3://${bucket}/`, "--delete", "--exclude", "index.html",
  "--cache-control", "public,max-age=31536000,immutable");
aws("s3", "cp", "dist/index.html", `s3://${bucket}/index.html`,
  "--cache-control", "no-cache", "--content-type", "text/html; charset=utf-8");

if (distributionId) {
  aws("cloudfront", "create-invalidation", "--distribution-id", distributionId, "--paths", "/index.html");
} else {
  console.log("CLOUDFRONT_DISTRIBUTION_ID が未設定のため、キャッシュ削除は省略しました。");
}
console.log("デプロイが完了しました。");
