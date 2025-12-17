import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Script from "next/script";
import React from "react"; // Importer le composant Script

import "./globals.css"
import {ThemeProvider} from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Smart CV Orchestrator - AI-Powered Resume Optimization",
  description: "Optimize your CV with AI and match it to job opportunities automatically",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <ThemeProvider>
        <Suspense fallback={null}>{children}</Suspense>
      </ThemeProvider>
        <Analytics />
      {/* Charger le script de Google de manière asynchrone */}
      <Script src="https://accounts.google.com/gsi/client" strategy="beforeInteractive" />
      </body>
    </html>
  )
}
