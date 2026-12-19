'use client';
import { useEffect, useRef } from 'react';
import FxDigital from './cards/FxDigital';
import RubyDigital from './cards/RubyDigital';
import IpgAutomotive from './cards/IpgAutomotive';
import PubMetrix from './cards/PubMetrix';
import GlobalLogic from './cards/GlobalLogic';

/* Sticky card tops (px) used by the stacking layout. Each card sticks 80px below the previous one. */
const TOPS = [88, 168, 248, 328, 408];
/* Cards are shown one below the other for now. Set to true to bring back stacking + collapse. */
const STACKING = false;
const GAP = 56;
/* Space kept visible below a card's bottom edge before the next card slides over it. */
const BOTTOM_MARGIN = 24;
/* How far below the viewport the next card stays while the current one is fully in view. */
const NEXT_HIDDEN = 16;

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !STACKING) return;
    const fit = () => {
      const c = Array.from(root.querySelectorAll<HTMLElement>('article.cd'));
      if (c.length !== 5) return;
      const h = c.map((el) => el.offsetHeight);
      const vh = Math.min(window.innerHeight, window.screen?.height || 1000);
      // A card taller than the space available sticks higher up (negative top), so you can
      // scroll to its bottom edge, with a margin below it, before the next card slides over.
      const tops = TOPS.map((t, k) => Math.min(t, vh - h[k] - BOTTOM_MARGIN));
      c.forEach((el, k) => {
        if (k < 4) el.style.top = tops[k] + 'px';
      });
      for (let k = 0; k < 4; k++) {
        // Distance to the next card: at least GAP, and enough that the next card is still
        // below the viewport while this one is stuck, so its bottom edge is seen first.
        const net = Math.max(GAP, vh - tops[k] - h[k] + NEXT_HIDDEN);
        const mb = Math.max(net, tops[4] + h[4] - tops[k] - h[k]);
        c[k].style.marginBottom = mb + 'px';
        c[k + 1].style.marginTop = -(mb - net) + 'px';
      }
    };
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    root.querySelectorAll('article.cd').forEach((el) => ro?.observe(el));
    return () => {
      window.removeEventListener('resize', fit);
      window.removeEventListener('load', fit);
      ro?.disconnect();
    };
  }, []);

  return (
    <>
      <section
        id="projects"
        style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 32px 56px' }}
      >
        <div ref={ref} style={{ timelineScope: '--s2,--s3,--s4,--s5' }}>
          <FxDigital />
          <RubyDigital />
          <IpgAutomotive />
          <PubMetrix />
          <GlobalLogic />
        </div>
      </section>
    </>
  );
}
