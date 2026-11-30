import fs from "node:fs";
import path from "node:path";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Navbar from "@/components/Navbar";
import ProjectSection from "@/components/ProjectSection";
import Providers from "@/components/Providers";
import Stack from "@/components/Stack";
import Work from "@/components/Work";
import { faq } from "@/data/faq";
import { cloudDreamsProjects, freelanceProjects, projects } from "@/data/projects";
import { site } from "@/data/site";

// Checked at build time so missing images fall back to placeholders.
const exists = (publicPath: string) => fs.existsSync(path.join(process.cwd(), "public", publicPath));

export default function Home() {
  const projectsWithImages = projects.map((p) => ({ ...p, hasImage: exists(p.image) }));
  const clientSites = cloudDreamsProjects.map((p) => ({ ...p, hasImage: exists(p.image) }));
  const freelanceSites = freelanceProjects.map((p) => ({ ...p, hasImage: exists(p.image) }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#projects`,
        name: `Websites and apps built by ${site.name}`,
        itemListElement: [...clientSites, ...freelanceSites, ...projects].map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.title,
            description: p.description,
            ...(p.liveUrl && { url: p.liveUrl }),
            creator: { "@id": `${site.url}/#person` },
            keywords: p.tech.join(", "),
          },
        })),
      },
    ],
  };

  return (
    <Providers>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-red focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero hasPhoto={exists("hero.png")} />
        <Work projects={projectsWithImages} />
        <ProjectSection
          id="cloud-dreams"
          label="Developed at Cloud Dreams"
          lines={["Live client", "sites."]}
          intro="Business websites I designed, developed and launched as a Software Engineer at Cloud Dreams, Coimbatore."
          projects={clientSites}
        />
        <ProjectSection
          id="freelance"
          label="Freelance projects"
          lines={["Freelance", "builds."]}
          intro="Portfolios, brand sites and invitations I built directly for my own freelance clients."
          projects={freelanceSites}
        />
        <Journey hasCertificate={exists("certificate.jpg")} />
        <Stack />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </Providers>
  );
}
