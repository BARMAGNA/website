import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layouts/navbar";
import { PageEntrance } from "@/components/layouts/page-entrance";
import { AboutSection } from "@/components/sections/about";
import { Hero } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import FadeContent from "@/components/ui/fade-content";
import { studioPages } from "@/constants/layout-data";

export default function Home() {
  return (
    <PageEntrance>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <div className="studio-container studio-overview">
          {studioPages
            .filter(({ slug }) => slug === "team" || slug === "contact")
            .map(({ slug, title, summary }) => (
              <FadeContent
                as="section"
                className="studio-section"
                id={slug}
                key={slug}
                aria-labelledby={`${slug}-title`}
              >
                <h2 id={`${slug}-title`}>{title}</h2>
                <div>
                  <p>{summary}</p>
                  <Link href={`/${slug}`}>
                    {title} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </FadeContent>
            ))}
        </div>
      </main>
    </PageEntrance>
  );
}
