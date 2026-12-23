"use client";

import { Database, Globe, Smartphone } from "lucide-react";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { Bento2, Bento2Tile } from "@/components/about/bento2";
import { StudioWorkflow } from "@/components/about/studio-workflow";
import { useVisualsWarm } from "@/components/layouts/page-entrance";
import { AiToolsStrip } from "@/components/ui/ai-tools-strip";
import { Terminal } from "@/components/ui/terminal";
import { aboutTerminal, aboutTiles } from "@/constants/about-data";
import { useInViewport } from "@/hooks/use-in-viewport";

const Strands = dynamic(() => import("@/components/ui/strands"), {
  ssr: false,
});
const WebThreads = dynamic(() => import("@/components/ui/web-threads"), {
  ssr: false,
});
const products = [
  { title: "ERP systems", detail: "Inventory & operations", Icon: Database },
  {
    title: "Mobile apps",
    detail: "Customer & team workflows",
    Icon: Smartphone,
  },
  { title: "Web services", detail: "Applications & APIs", Icon: Globe },
] as const;

function ProductsVisual({ revealed }: { revealed: boolean }) {
  const { ref, inView } = useInViewport<HTMLDivElement>(true);
  const reducedMotion = useReducedMotion();
  const visualsWarm = useVisualsWarm();

  return (
    <div ref={ref} className="about-products__visual" aria-hidden="true">
      {(inView || visualsWarm) && !reducedMotion && (
        <div className="about-products__threads">
          <WebThreads
            colors={["#5c7567", "#8faf9a", "#d6a65d"]}
            coreColor="#f5f2e9"
            threadCount={6}
            spread={0.29}
            frequency={3.8}
            angle={-8}
            brightness={0.82}
            depth={0.35}
            pulses={0.35}
            fade={0.22}
            grain={0}
            intro={false}
            dpr={0.65}
            maxFps={30}
          />
        </div>
      )}
      <div className="about-products__orb">
        {(revealed || visualsWarm) && (
          <Strands
            colors={["#6b8f77", "#d6a65d", "#edf5e6", "#85ba97", "#426455"]}
            speed={0.72}
            listening
            energy={0.72}
            dispersion={0.48}
            glassSize={1.18}
            maxDevicePixelRatio={1.5}
          />
        )}
      </div>
    </div>
  );
}

export function AboutBento() {
  return (
    <Bento2>
      <Bento2Tile variant="products" {...aboutTiles.products}>
        {({ revealed }) => (
          <>
            <ul className="about-products__services">
              {products.map(({ title, detail, Icon }) => (
                <li key={title}>
                  <Icon size={18} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </div>
                </li>
              ))}
            </ul>
            <ProductsVisual revealed={revealed} />
          </>
        )}
      </Bento2Tile>
      <Bento2Tile variant="terminal" {...aboutTiles.terminal}>
        {({ active }) => <Terminal active={active} {...aboutTerminal} />}
      </Bento2Tile>
      <Bento2Tile variant="workflow" {...aboutTiles.workflow}>
        {({ active, revealed }) => (
          <StudioWorkflow active={active} revealed={revealed} />
        )}
      </Bento2Tile>
      <Bento2Tile variant="ai" {...aboutTiles.ai}>
        {({ active }) => <AiToolsStrip active={active} />}
      </Bento2Tile>
    </Bento2>
  );
}
