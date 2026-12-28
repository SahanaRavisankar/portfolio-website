import { inventory } from '../../data/content.js';
import Section from '../Section/Section.jsx';
import './Skills.css';

export default function Skills() {
  return (
    <Section id="skills" gate={{ color: '#a6e22e', icon: '◆', label: 'LEVEL 03' }} seed={2}>
      <p className="tag">INVENTORY</p>
      <h2>Skills</h2>
      <div className="grid skills-grid">
        {inventory.map((group) => (
          <article key={group.title} className="card">
            <h3>{group.title}</h3>
            <div className="slots">
              {group.items.map((item, i) => <span key={i}>{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
