import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Inter } from "next/font/google";
import CursorPreloader, { PreloaderHeadScript } from "@/components/CursorPreloader";
import { site } from "@/data/site";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-caveat", display: "swap" });

const title = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  keywords: ["Sabarish Kannan P", "MERN full stack developer", "MERN stack developer", "Next.js developer", "React developer", "Coimbatore", "web developer Coimbatore", "website developer Coimbatore", "Cloud Dreams", "SEO web developer", "web developer portfolio"],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title,
    description: site.description,
    siteName: `${site.firstName}'s Portfolio`,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1672, height: 941, alt: `${site.name} — portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      alternateName: ["Sabarish Kannan", "Sabarish", "sabxrish._"],
      url: site.url,
      mainEntityOfPage: { "@id": `${site.url}/#profile` },
      image: [
        {
          "@type": "ImageObject",
          url: `${site.url}/hero.png`,
          caption: `${site.name} — ${site.role} in Coimbatore, India`,
          representativeOfPage: true,
        },
        {
          "@type": "ImageObject",
          url: `${site.url}/og.jpg`,
          caption: `${site.name} portfolio preview`,
        },
      ],
      email: `mailto:${site.email}`,
      telephone: site.phone,
      jobTitle: "Software Engineer",
      description: site.description,
      worksFor: { "@type": "Organization", name: "Cloud Dreams", address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressCountry: "IN" } },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Sri Ramakrishna Mission Vidyalaya College of Arts and Science",
        address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      },
      address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      knowsLanguage: ["English", "Tamil"],
      knowsAbout: ["MERN stack", "MongoDB", "Express.js", "React", "Next.js", "Node.js", "PHP", "Responsive web design", "SEO", "Schema.org structured data"],
      hasCredential: { "@type": "EducationalOccupationalCredential", name: "MERN Stack Development Certification", recognizedBy: { "@type": "Organization", name: "Pumo Technovation" } },
      sameAs: [site.github, site.linkedin, site.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} — Portfolio`,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: title,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
      dateModified: new Date().toISOString(),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The head script adds a "cp-pre" class to <html> before React loads, so React
    // must not warn about that attribute differing from the server HTML.
    <html lang="en" className={`${anton.variable} ${inter.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <PreloaderHeadScript />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        {/* Live site: intro once per browser tab. Local `npm run dev`: every refresh. */}
        <CursorPreloader
          badge="SK"
          accent="#3B82F6"
          names={["Sabarish", "Claude", "Design"]}
          oncePerSession={process.env.NODE_ENV === "production"}
        />
      </body>
    </html>
  );
}
