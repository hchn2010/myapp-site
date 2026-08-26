import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "App 星轨｜独立开发者作品集",
  description: "沿着数字星轨，探索 Codebook、Mono Ledger 与 Vland Atlas。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
