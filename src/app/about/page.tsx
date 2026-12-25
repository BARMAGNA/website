import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { StudioCore } from "@/components/about/studio-core";
import { StudioTerminal, StudioTools } from "@/components/about/studio-live";
import { StudioWorkflow } from "@/components/about/studio-workflow";
import { PageFrame } from "@/components/layouts/page-frame";
import { Button } from "@/components/ui/button";
import { CutText } from "@/components/ui/cut-text";
import { FitText } from "@/components/ui/fit-text";
import {
  aboutAi,
  aboutCore,
  aboutData,
  aboutPrinciples,
  aboutProcess,
  aboutStudio,
  nameLetters,
  nameStory,
} from "@/constants/about-data";
import { brandWordmark } from "@/constants/layout-data";

export const metadata: Metadata = {
  title: aboutData.label,
  description: aboutData.summary,
};

export default function AboutPage() {
  return (
    <PageFrame className="about">
      <div className="ground ground--ivory">
        <header className="about__header wrap">
          <FitText as="h1" lines={aboutData.headingLines} />
          <div>
            <CutText soft now delay={0.5} className="lead">
              {aboutData.summary}
            </CutText>
            <p className="muted follow">{aboutData.location}</p>
          </div>
        </header>
        <section className="letters wrap" aria-labelledby="letters-title">
          <div className="letters__intro">
            <CutText as="h2" id="letters-title">
              {nameLetters.title}
            </CutText>
            <p className="muted">{nameLetters.summary}</p>
          </div>
          <div className="letters__sheet">
            <Image
              {...brandWordmark.dark}
              alt="BARMAGNA"
              sizes="(min-width: 64rem) 94vw, 92vw"
            />
            <ol
              style={
                {
                  "--columns": nameLetters.letters
                    .map(({ from, to }) => `${to - from}fr`)
                    .join(" "),
                } as CSSProperties
              }
            >
              {nameLetters.letters.map(({ letter, title, detail }, index) => (
                <li
                  key={title}
                  style={{ "--index": index + 1 } as CSSProperties}
                >
                  <b aria-hidden="true">{letter}</b>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
      <section className="verb wrap">
        <p lang="ar" dir="rtl">
          {nameStory.arabic}
        </p>
        <CutText className="verb__note" delay={0.2}>
          {nameStory.note}
        </CutText>
      </section>
      <section className="core" aria-labelledby="core-title">
        <StudioCore />
        <div className="core__copy wrap">
          <CutText as="h2" id="core-title">
            {aboutCore.title}
          </CutText>
          <CutText soft delay={0.3} className="lead">
            {aboutCore.detail}
          </CutText>
        </div>
        <ul className="wrap">
          {aboutCore.products.map(({ title, detail }) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="process" aria-labelledby="process-title">
        <CutText as="h2" id="process-title" className="wrap">
          {aboutProcess.title}
        </CutText>
        <ol>
          {aboutProcess.steps.map(({ title, detail }) => (
            <li key={title}>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="inside wrap" aria-labelledby="inside-title">
        <div className="inside__copy">
          <CutText as="h2" id="inside-title">
            {aboutStudio.title}
          </CutText>
          <CutText soft delay={0.3} className="lead muted">
            {aboutStudio.detail}
          </CutText>
        </div>
        <StudioTerminal />
        <StudioWorkflow />
        <div className="inside__copy">
          <h3>{aboutStudio.brief}</h3>
          <p className="muted">{aboutStudio.briefDetail}</p>
        </div>
      </section>
      <section className="principles wrap" aria-labelledby="principles-title">
        <CutText as="h2" id="principles-title">
          {aboutPrinciples.title}
        </CutText>
        <dl>
          {aboutPrinciples.items.map(({ title, detail }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd className="muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="halves" aria-labelledby="ai-title">
        <CutText as="h2" id="ai-title" className="wrap">
          {aboutAi.title}
        </CutText>
        <StudioTools />
        {aboutAi.halves.map(({ title, detail }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p className="lead">{detail}</p>
          </div>
        ))}
      </section>
      <p className="about__team wrap">
        <Button href={aboutData.action.href}>{aboutData.action.label}</Button>
      </p>
    </PageFrame>
  );
}
