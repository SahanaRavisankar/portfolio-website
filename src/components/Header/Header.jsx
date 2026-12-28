import { sections } from '../../data/content.js';
import useActiveSection from './useActiveSection.js';
import './Header.css';

export default function Header() {
  const active = useActiveSection();
  return (
    <header className="header">
      <div className="bar">
        <a className="logo" href="#home">SAHANA<span>♥</span></a>
        <nav aria-label="Main">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'on' : undefined}>{s.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
