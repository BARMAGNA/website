import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layouts/navbar";
import { AboutSection } from "@/components/sections/about";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { TeamDirectory } from "@/components/team/team-directory";
import FadeContent from "@/components/ui/fade-content";
import { studioPages } from "@/constants/layout-data";

export function generateStaticParams() {
  return studioPages.map(({ slug }) => ({ page: slug }));
}

export async function generateMetadata({ params }: PageProps<"/[page]">) {
  const { page } = await params;
  const content = studioPages.find(({ slug }) => slug === page);
  if (!content) notFound();
  return { title: `${content.title} | BARMAGNA`, description: content.summary };
}

export default async function StudioPage({ params }: PageProps<"/[page]">) {
  const { page } = await params;
  const content = studioPages.find(({ slug }) => slug === page);
  if (!content) notFound();

  return (
    <div className="studio-home min-h-svh">
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className={
          content.slug === "about" ||
          content.slug === "projects" ||
          content.slug === "services"
            ? "studio-page"
            : "studio-container studio-page"
        }
      >
        {content.slug === "about" ? (
          <AboutSection standalone />
        ) : content.slug === "projects" ? (
          <ProjectsSection standalone />
        ) : content.slug === "services" ? (
          <ServicesSection standalone />
        ) : (
          <FadeContent as="header" stagger={0.075}>
            <p className="hero__discipline">BARMAGNA</p>
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
            {"link" in content && (
              <a href={content.link.href}>
                {content.link.label}{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </FadeContent>
        )}
        {page === "team" && <TeamDirectory />}
      </main>
    </div>
  );
}
