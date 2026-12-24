import "@/styles/sketches.css";
import "@/styles/home.css";
import "@/styles/pages.css";
import "@/styles/studio.css";
import { Navbar } from "@/components/layouts/navbar";
import { SiteFooter } from "@/components/layouts/site-footer";

export default function StudioLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      {children}
      <SiteFooter />
    </>
  );
}
