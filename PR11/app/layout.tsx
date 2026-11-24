import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BookSpace — Електронна бібліотека",
  description: "Знаходь книги та відкривай нові світи",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <header className="header">
          <Link href="/" className="logo">
            BookSpace
          </Link>

          <nav className="navigation">
            <Link href="/">Головна</Link>
            <Link href="/catalog">Каталог</Link>
            <Link href="/form">Заявка</Link>
          </nav>
        </header>

        {children}

        <footer className="footer">
          <p>© 2026 BookSpace. Електронна бібліотека.</p>
        </footer>
      </body>
    </html>
  );
}