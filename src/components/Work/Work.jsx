import { SiCouchbase } from 'react-icons/si';
import { quests } from '../../data/content.js';
import Section from '../Section/Section.jsx';
import './Work.css';

const logos = {
  couchbase: <SiCouchbase color="#ea2328" />,
  wayground: <img src="logos/wayground.png" alt="" width="28" height="28" />,
};

export default function Work() {
  return (
    <Section id="work" gate={{ color: '#ff6b3d', icon: '★', label: 'LEVEL 02' }} pines seed={1}>
      <p className="tag">QUEST LOG</p>
      <h2>Work experience</h2>
      <ol className="quests">
        {quests.map((q, i) => (
          <li key={i} className="card">
            <span className="pill">{q.status}</span>
            <div className="quest-head">
              {q.logo && <span className="logo-badge" aria-hidden="true">{logos[q.logo]}</span>}
              <h3>{q.title}</h3>
            </div>
            <p><strong>{q.meta}</strong></p>
            <ul>
              {q.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
