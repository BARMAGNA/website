import "@/styles/home.css";
import "@/styles/pages.css";
import "@/styles/profile-card.css";
import "@/styles/studio.css";
import { Navbar } from "@/components/layouts/navbar";
import { SiteFooter } from "@/components/layouts/site-footer";
import { Reveals } from "@/components/ui/reveals";

export default function StudioLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Reveals />
      <Navbar />
      {children}
      <SiteFooter />
    </>
  );
}
