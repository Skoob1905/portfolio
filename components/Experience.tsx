'use client';
import { useEffect, useRef } from 'react';
import FxDigital from './cards/FxDigital';
import RubyDigital from './cards/RubyDigital';
import IpgAutomotive from './cards/IpgAutomotive';
import PubMetrix from './cards/PubMetrix';
import GlobalLogic from './cards/GlobalLogic';

/* Sticky card tops (px) used by the stacking layout. Each card sticks 80px below the previous one. */
const TOPS = [88, 168, 248, 328, 408];
const GAP = 56;

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const fit = () => {
      const c = Array.from(root.querySelectorAll<HTMLElement>('article.cd'));
      if (c.length !== 5) return;
      const h = c.map((el) => el.offsetHeight);
      for (let k = 0; k < 4; k++) {
        const mb = Math.max(GAP, TOPS[4] + h[4] - TOPS[k] - h[k]);
        c[k].style.marginBottom = mb + 'px';
        c[k + 1].style.marginTop = -(mb - GAP) + 'px';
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
        style={{ maxWidth: '1120px', margin: '0 auto', padding: '40px 32px 56px' }}
      >
        <div ref={ref} style={{ timelineScope: '--s2,--s3,--s4,--s5' }}>
          <FxDigital />
          <RubyDigital />
          <IpgAutomotive />
          <PubMetrix />
          <GlobalLogic />
          <div aria-hidden="true" style={{ height: '100vh' }} />
        </div>
      </section>
    </>
  );
}
