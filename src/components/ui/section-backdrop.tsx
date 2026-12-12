import FadeContent from "@/components/ui/fade-content";

export function SectionBackdrop({ text }: { text: string }) {
  return (
    <FadeContent
      className="section-backdrop"
      aria-hidden="true"
      stagger={0.065}
      threshold={0.04}
    >
      {Array.from(text, (character, index) => (
        <span key={index}>{character}</span>
      ))}
    </FadeContent>
  );
}
