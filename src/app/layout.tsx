import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import Navbar from "@/components/Navbar/Navbar";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  title: "Bereana ChMS",
  description: "Sistema de Gestão da Igreja Batista Bereana",
};

import { AuthProvider } from "@/contexts/AuthContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <AuthProvider>
          <div className={styles.appLayout}>
            <Navbar />
            <main className={styles.mainContent}>
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
