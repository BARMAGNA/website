/**
 * A script that runs while the page is first being read. When React draws it
 * later, in the browser, it must stay plain text: it would not run anyway.
 */
export function InlineScript({ code }: { code: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
