import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CosmicLens AI | Transform Photos Into Masterpieces With AI",
  description:
    "Upload, Enhance, Edit and Create Stunning Visuals Using Advanced Artificial Intelligence. Professional AI-powered photo editing, background removal, upscaling, and more.",
  keywords: [
    "AI photo editor",
    "photo enhancement",
    "background removal",
    "image upscaling",
    "AI photography",
    "photo editing",
    "CosmicLens",
  ],
  openGraph: {
    title: "CosmicLens AI | Transform Photos Into Masterpieces With AI",
    description:
      "Upload, Enhance, Edit and Create Stunning Visuals Using Advanced Artificial Intelligence.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CosmicLens AI | Transform Photos Into Masterpieces With AI",
    description:
      "Upload, Enhance, Edit and Create Stunning Visuals Using Advanced Artificial Intelligence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="theme-color" content="#050505" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><circle cx='20' cy='20' r='18' fill='none' stroke='%23ff003c' stroke-width='2'/><circle cx='20' cy='20' r='3' fill='%23ff003c'/></svg>" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
