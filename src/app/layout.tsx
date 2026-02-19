import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TopTabs } from "@/components/TopTabs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Boardroom",
  description: "Boardroom Chat + Mission Control",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="appShell">
          <header className="appHeader">
            <div className="brand">Boardroom</div>
            <TopTabs />
            <div className="headerRight" />
          </header>
          <div className="appContent">{children}</div>
        </div>
      </body>
    </html>
  );
}
