import "./globals.css";
import type { Metadata } from "next";

import Cursor from "./components/Cursor";
import PageTransition from "./components/PageTransition";

export const metadata: Metadata = {
  title: "romanur.flowers",
  description: "Luxury floral studio experience",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* 🌸 Luxury Font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>

      <body
        style={{
          margin: 0,
          padding: 0,
          fontFamily: "'Playfair Display', serif",
          backgroundColor: "#FAF8F5",
          color: "#1E1E22",
        }}
      >
        {/* 🌸 Custom Cursor */}
        <Cursor />

        {/* 🌸 Page Transition Wrapper */}
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}