import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { InkObserver } from "@/components/InkObserver";
import { Providers } from "@/components/Providers";
import { education, experience, profile, projects, skills } from "@/content/profile";
import { siteUrl, isPublicDeployment } from "@/lib/site";
import "./globals.css";

/*
 * One variable family does all the type: Archivo's width axis (62–125%) gives condensed poster
 * headlines, a normal-width text face and expanded small caps from a single self-hosted file.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const title = `${profile.name} | Full Stack Developer & AI / LLM Engineer`;
const description = `${profile.name}: Full Stack & AI / LLM Engineer in Jaipur, India, shipping LangGraph agents, RAG, FastAPI and NestJS backends, Next.js apps and on-device ML.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s · ${profile.name}`,
  },
  description,
  applicationName: profile.name,
  keywords: [
    profile.name,
    "Harshad Fozdar portfolio",
    "Full Stack Developer",
    "AI Engineer",
    "LLM Engineer",
    "LangGraph",
    "AI Agents",
    "RAG",
    "FastAPI",
    "NestJS",
    "Next.js",
    "React",
    "Kotlin Android",
    "On-device ML",
    "Redis BullMQ",
    "PostgreSQL",
    "GCP Cloud Run",
    "Jaipur",
    "India",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  category: "technology",
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "profile",
    title,
    description,
    url: "/",
    siteName: profile.name,
    locale: "en_IN",
    firstName: profile.firstName,
    lastName: profile.lastName,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  // Stay out of search engines until the site is deliberately deployed with NEXT_PUBLIC_SITE_URL.
  robots: isPublicDeployment
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f6f4ef",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

/**
 * Opts into scroll-triggered ink effects before first paint, so highlights and titles can start
 * hidden without flashing. Skipped for reduced motion; without JS everything renders final.
 */
const animScript = `(function(){try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-anim","")}catch(e){}})();`;

const pageUrl = new URL("/", siteUrl).href;
const personId = `${pageUrl}#person`;
const job = experience[0];

/** ProfilePage + Person (Google's profile-page structured data) and WebSite. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl}#profile`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en",
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      givenName: profile.firstName,
      familyName: profile.lastName,
      url: pageUrl,
      email: `mailto:${profile.email}`,
      jobTitle: profile.role,
      description,
      ...(profile.photo ? { image: new URL(profile.photo, siteUrl).href } : {}),
      worksFor: { "@type": "Organization", name: job.company },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: education.school,
        address: { "@type": "PostalAddress", addressLocality: "Mohali", addressRegion: "Punjab" },
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      sameAs: [profile.linkedin, profile.github],
      knowsAbout: skills.flatMap((group) => group.items),
      subjectOf: projects.map((project) => ({
        "@type": "CreativeWork",
        name: project.title,
        abstract: project.context,
        keywords: project.stack.join(", "),
        url: `${pageUrl}#${project.slug}`,
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${pageUrl}#website`,
      url: pageUrl,
      name: profile.name,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: animScript adds data-anim to <html> before React hydrates.
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: animScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <InkObserver />
        {/* Cookieless, first-party visitor counts. The script only exists on Vercel, so local
            and CI builds (no VERCEL=1) leave it out instead of requesting a missing file. */}
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
