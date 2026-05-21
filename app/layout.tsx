import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "沐爪宠物洗护",
  description: "沐爪宠物洗护预约、服务、环境、价目和到店信息。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
