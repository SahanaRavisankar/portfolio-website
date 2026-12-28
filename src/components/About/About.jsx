import { about } from '../../data/content.js';
import Downloads from '../Downloads/Downloads.jsx';
import Section from '../Section/Section.jsx';
import './About.css';

export default function About() {
  return (
    <Section id="about" gate={{ color: '#ffb02e', icon: '♥', label: 'LEVEL 01' }} pines seed={0}>
      <p className="tag">CHARACTER SHEET</p>
      <h2>About me</h2>
      <div className="grid">
        <article className="card"><h3>Origin story</h3><p>{about.story}</p></article>
        <article className="card"><h3>Training grounds</h3><p><strong>{about.degree}</strong><br />{about.college}</p></article>
        <article className="card">
          <h3>Focus areas</h3>
          {about.focus.map((h) => <span key={h} className="pill">{h}</span>)}
        </article>
        <article className="card outside">
          <h3>Side quests</h3>
          <p>Outside work, I enjoy:</p>
          {about.outside.map((o) => <span key={o} className="pill">{o}</span>)}
        </article>
      </div>
      <Downloads />
    </Section>
  );
}
