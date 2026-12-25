import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "熊出沒警報地圖｜Bear Alert Map";
const description = "在互動式地圖上查看熊、野豬與鹿的出沒通報。";

export const metadata: Metadata = {
  metadataBase: new URL("https://vince115-bear-alert-map.pages.dev"),
  title,
  description,
  // "./" 會依目前頁面解析，子頁面才會有自己的網址
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "zh_TW", siteName: "Bear Alert Map", url: "./", title, description },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
            <Navbar />
        {children}
      </body>
    </html>
  );
}
