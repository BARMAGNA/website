/**
 * Canvases for WebGL drawings.
 *
 * Next keeps the last few pages alive but hidden, and runs their effects again
 * when the visitor returns. A canvas gives the same context for life, so once
 * it is released it can never draw again. Each run of an effect therefore adds
 * its own canvas and takes it away at the end.
 */
export function addCanvas(host: HTMLElement, className: string) {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  canvas.setAttribute("aria-hidden", "true");
  // Browsers paint a lost drawing as a white sheet over the page.
  canvas.addEventListener("webglcontextlost", () => {
    canvas.style.display = "none";
  });
  host.append(canvas);
  return canvas;
}

/** Browsers allow about 16 drawings at once, so give this one back now. */
export function removeCanvas(
  canvas: HTMLCanvasElement,
  gl?: WebGLRenderingContext | WebGL2RenderingContext | null,
) {
  canvas.remove();
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
}
