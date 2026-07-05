import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Naved Mahtab Khan | Software Engineer",
  description:
    "Software Engineer with 4+ years of experience in frontend and full-stack web development using React.js, Next.js, TypeScript, Node.js, and Django.",
  keywords: [
    "Software Engineer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Full Stack Developer",
    "Frontend Developer",
  ],
  authors: [{ name: "Naved Mahtab Khan" }],
  openGraph: {
    title: "Naved Mahtab Khan | Software Engineer",
    description:
      "Software Engineer with 4+ years of experience in frontend and full-stack web development.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
