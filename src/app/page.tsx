import { Navbar } from "@/components/layouts/navbar";
import { PageEntrance } from "@/components/layouts/page-entrance";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { TeamSection } from "@/components/sections/team";

export default function Home() {
  return (
    <PageEntrance>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <TeamSection />
        <ContactSection />
      </main>
    </PageEntrance>
  );
}
