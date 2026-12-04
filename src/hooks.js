// Scroll effects shared by both layouts.
import { useEffect, useRef } from 'react';

/** Adds the class "in" to .mask and .fade elements as they scroll into view. */
export function useInView() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.mask, .fade').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Writes scroll progress through a tall element (0 → 1) into the CSS variable --p,
 *  and passes it to onProgress for anything CSS alone cannot do. */
export function useScrollProgress(onProgress) {
  const ref = useRef(null);
  const cb = useRef(onProgress);
  useEffect(() => {
    cb.current = onProgress;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      el.style.setProperty('--p', p.toFixed(3));
      cb.current?.(p, el);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

/** Mounts the Three.js scene on a canvas after first paint and keeps its colours in step with the theme. */
export function useScene(canvasRef, palette, view) {
  const sceneRef = useRef(null);
  const paletteRef = useRef(palette);
  useEffect(() => {
    let cancelled = false;
    import('./scene.js').then(({ mountScene }) => {
      if (!cancelled && canvasRef.current) sceneRef.current = mountScene(canvasRef.current, paletteRef.current, view);
    });
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);
  useEffect(() => {
    paletteRef.current = palette;
    sceneRef.current?.setPalette(palette);
  }, [palette]);
}
