import { ContactClose } from "@/components/home/contact-close";
import { Hero } from "@/components/home/hero";
import { Planet } from "@/components/home/planet";
import { ProjectStrip } from "@/components/home/project-strip";
import { ServiceWheel } from "@/components/home/service-wheel";
import { TeamBadges } from "@/components/home/team-badges";
import { Intro } from "@/components/layouts/intro";
import { PageFrame } from "@/components/layouts/page-frame";

export default function Home() {
  return (
    <>
      <Intro />
      <PageFrame className="home">
        <Planet />
        <Hero />
        <ProjectStrip />
        <ServiceWheel />
        <TeamBadges />
        <ContactClose />
      </PageFrame>
    </>
  );
}
