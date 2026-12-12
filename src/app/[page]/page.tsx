import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layouts/navbar";
import { AboutSection } from "@/components/sections/about";
import { ProjectsSection } from "@/components/sections/projects";
import { TeamDirectory } from "@/components/team/team-directory";
import { studioPages, studioServices } from "@/constants/layout-data";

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
          content.slug === "about" || content.slug === "projects"
            ? "studio-page"
            : "studio-container studio-page"
        }
      >
        {content.slug === "about" ? (
          <AboutSection standalone />
        ) : content.slug === "projects" ? (
          <ProjectsSection standalone />
        ) : (
          <header>
            <p className="hero__discipline">BARMAGNA</p>
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
            {"link" in content && (
              <a href={content.link.href}>
                {content.link.label}{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </header>
        )}
        {page === "team" && <TeamDirectory />}
        {page === "services" &&
          studioServices.map(({ id, label, description }) => (
            <section key={id} id={id} className="studio-section">
              <h2>{label}</h2>
              <p>{description}</p>
            </section>
          ))}
      </main>
    </div>
  );
}
