import { useEffect, useRef, type RefObject } from "react";

declare global {
  interface Window {
    umami?: {
      track: (name: string, data?: Record<string, string | number>) => void;
    };
  }
}

const QUARTERS = [25, 50, 75, 100] as const;

/** Fires a one-time "read-depth" event (data: slug, percent) each time the
 * reader passes a quarter of the post's text. No-op when the tracker is
 * absent (dev, DNT visitors, blocked script). */
export function useReadDepth(slug: string, ref: RefObject<HTMLElement | null>) {
  const fired = useRef(new Set<number>());

  useEffect(() => {
    fired.current = new Set<number>(); // reset when navigating post → post

    const check = () => {
      const el = ref.current;
      if (!el || !window.umami) return;
      const rect = el.getBoundingClientRect();
      const read = ((window.innerHeight - rect.top) / rect.height) * 100;
      for (const q of QUARTERS) {
        if (read >= q && !fired.current.has(q)) {
          fired.current.add(q);
          window.umami.track("read-depth", { slug, percent: q });
        }
      }
    };

    check(); // short posts may already pass the first quarter on load
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [slug, ref]);
}
