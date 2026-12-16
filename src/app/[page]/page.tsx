import { notFound } from "next/navigation";
import { Navbar } from "@/components/layouts/navbar";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { TeamSection } from "@/components/sections/team";
import { studioPages } from "@/constants/layout-data";

const sections = {
  about: AboutSection,
  projects: ProjectsSection,
  services: ServicesSection,
  team: TeamSection,
  contact: ContactSection,
};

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
  const Section = sections[content.slug];

  return (
    <div className="studio-home min-h-svh">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="studio-page">
        <Section standalone />
      </main>
    </div>
  );
}
