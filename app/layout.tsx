import type { Metadata, Viewport } from "next";
import { personalInfo } from "../src/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: `${personalInfo.name} - Portfolio`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.bio,
  applicationName: `${personalInfo.name} - Portfolio`,
  authors: [{ name: personalInfo.name, url: personalInfo.linkedin }],
  creator: personalInfo.name,
  keywords: [
    personalInfo.name,
    personalInfo.role,
    "Software Engineer",
    "Portfolio",
    "React",
    "Next.js",
    "TypeScript",
    "AI",
    "Machine Learning",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/LOGO.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${personalInfo.name} - Portfolio`,
    title: `${personalInfo.name} - ${personalInfo.role}`,
    description: personalInfo.bio,
    images: [{ url: personalInfo.image, alt: personalInfo.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} - ${personalInfo.role}`,
    description: personalInfo.bio,
    images: [personalInfo.image],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#090807",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
