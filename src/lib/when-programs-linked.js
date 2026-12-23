/**
 * Runs `onReady` once every WebGL program has finished linking.
 *
 * Reading LINK_STATUS or a uniform location before the driver is done blocks
 * the main thread, which shows up as a frozen scroll. Where the browser can
 * report progress we check once per frame instead of waiting.
 *
 * @param {WebGL2RenderingContext} gl
 * @param {WebGLProgram[]} programs
 * @param {() => void} onReady
 * @returns {() => void} cancels the pending check
 */
export function whenProgramsLinked(gl, programs, onReady) {
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  let raf = 0;

  const check = () => {
    raf = 0;
    if (gl.isContextLost()) return;
    const pending =
      parallel &&
      programs.some(
        (program) =>
          !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR),
      );
    if (pending) raf = requestAnimationFrame(check);
    else onReady();
  };

  raf = requestAnimationFrame(check);
  return () => cancelAnimationFrame(raf);
}
