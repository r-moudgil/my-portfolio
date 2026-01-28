/** app/layout.tsx */
import React from "react";
import "./globals.css";
import Navbar from "./components/Navbar";
import "@fontsource/playfair-display";

export const metadata = {
  title: "Rudrakshi Moudgil – Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Rudrakshi Moudgil – Portfolio</title>
      </head>
      <body className="w-full overflow-x-hidden bg-white text-slate-900">
        <Navbar/>
        <main className="max-w-7xl mx-auto px-4 md:px-12">
          {children}
        </main>
      </body>
    </html>
  );
}

