import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "./SessionProvider";

export const metadata: Metadata = {
  title: "SOKO — Mangathèque",
  description: "Application privée de gestion de mangathèque",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className="antialiased">
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
