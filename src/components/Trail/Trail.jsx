import { useEffect, useRef } from 'react';
import './Trail.css';

// Dotted path that winds through every section of its parent <main>.
export default function Trail() {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    const main = svg.parentElement;
    function draw() {
      svg.setAttribute('height', 0);
      const w = main.clientWidth;
      const h = main.scrollHeight;
      svg.setAttribute('width', w);
      svg.setAttribute('height', h);
      let x = w / 2;
      let y = main.querySelector('.hero').offsetHeight;
      let d = `M${x} ${y}`;
      main.querySelectorAll('section').forEach((s, i) => {
        const nx = w * (i % 2 ? 0.9 : 0.1);
        const ny = s.offsetTop + s.offsetHeight * 0.6;
        const m = (y + ny) / 2;
        d += ` C${x} ${m} ${nx} ${m} ${nx} ${ny}`;
        x = nx;
        y = ny;
      });
      svg.firstChild.setAttribute('d', d);
    }
    const ro = new ResizeObserver(draw); // also fires once on observe
    ro.observe(main);
    return () => ro.disconnect();
  }, []);

  return <svg ref={ref} className="trail" aria-hidden="true"><path /></svg>;
}
