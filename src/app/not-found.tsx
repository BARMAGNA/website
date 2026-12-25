import type { Metadata } from "next";
import { PageFrame } from "@/components/layouts/page-frame";
import { Button } from "@/components/ui/button";
import { CutText } from "@/components/ui/cut-text";
import { FitText } from "@/components/ui/fit-text";
import { notFoundPage } from "@/constants/layout-data";

export const metadata: Metadata = { title: notFoundPage.title };

export default function NotFound() {
  return (
    <PageFrame className="missing wrap">
      <FitText as="h1" lines={notFoundPage.heading} />
      <CutText soft now delay={0.5} className="lead">
        {notFoundPage.text}
      </CutText>
      <Button href="/" className="follow">
        {notFoundPage.action}
      </Button>
    </PageFrame>
  );
}
