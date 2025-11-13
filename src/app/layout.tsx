import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import Navbar from "@/components/shared/Navbar";
import AuthRedirectHandler from "@/components/shared/AuthRedirectHandler";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "مدير البناء",
  description: "إدارة مشاريع البناء والمهام والمواد والفريق",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AntdRegistry>
          <ConfigProvider
            direction="rtl"
            theme={{
              token: {
                colorPrimary: "#000000",
                borderRadius: 8,
                colorBorder: "#8c8c8c",
                colorBorderSecondary: "#a6a6a6",
              },
            }}
          >
            <AuthRedirectHandler />
            <Navbar />
            {children}
          </ConfigProvider>
        </AntdRegistry>
        <Analytics />
      </body>
    </html>
  );
}

