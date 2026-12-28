import Decor from './Decor.jsx';
import './Section.css';

export default function Section({ id, gate, pines, seed, wrapClass = '', children }) {
  return (
    <section id={id} className="section">
      <div className="gate" style={{ '--c': gate.color }} aria-hidden="true">
        <i>{gate.icon}</i><b>{gate.label}</b>
      </div>
      <div className={`wrap ${wrapClass}`}>{children}</div>
      <Decor pines={pines} seed={seed} />
    </section>
  );
}
