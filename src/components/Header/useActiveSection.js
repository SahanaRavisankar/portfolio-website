import { useEffect, useState } from 'react';

export default function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    document.querySelectorAll('section, #home').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}
