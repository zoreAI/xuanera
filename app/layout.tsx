import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "渲纪元 · AI 图像处理资源包",
  description:
    "AI 赋能图像 & 视频处理。电商图片精修、详情自动生成、去水印、图生视频、图片翻译、电商洗图 — 一站式 API 资源包。",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }]
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
