import { About } from "@/components/About";
import { BootVeil } from "@/components/BootVeil";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { GlobalAffordances } from "@/components/GlobalAffordances";
import { Hero } from "@/components/Hero";
import { LanguageProvider } from "@/components/LanguageProvider";
import { BatCursor } from "@/components/BatCursor";
import { LocalizedSkipLink } from "@/components/LocalizedSkipLink";
import { MotionProvider } from "@/components/MotionProvider";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Trajectory } from "@/components/Trajectory";
import { site } from "@/data/site";

export const dynamic = "force-static";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Inteli" },
    { "@type": "CollegeOrUniversity", name: "UFABC" },
  ],
  knowsLanguage: ["Português", "Inglês"],
};

export default function Home() {
  return (
    <LanguageProvider>
      <MotionProvider>
        <BootVeil />
        <LocalizedSkipLink />
        <GlobalAffordances />
        <BatCursor />
        <main id="conteudo">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Trajectory />
          <Contact />
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </MotionProvider>
    </LanguageProvider>
  );
}
