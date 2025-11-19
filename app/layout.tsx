import "./globals.css"; // 全局样式及TailwindCSS
import { Viewport } from "next";
import { metadataGenerators } from "@/lib/metadata";
import { Noto_Sans_SC } from "next/font/google"; //Next.js 官方推荐新方式：next/font/google（自动下载字体、自动本地托管）

//  防止字体 fallback 被浏览器强制换成系统奇怪的字体
const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

// 默认使用中文 metadata
export const metadata = metadataGenerators.root("zh");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,

  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020817" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <body className={`w-full min-h-screen ${notoSansSC.className}`}>
        {children}
      </body>
    </html>
  );
}
