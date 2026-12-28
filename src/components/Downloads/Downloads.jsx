import { downloads } from '../../data/content.js';
import './Downloads.css';

export default function Downloads() {
  return (
    <div id="downloads" className="grid downloads">
      {downloads.map((doc) => (
        <article key={doc.title} className="card">
          <h3>{doc.title}</h3>
          <div className="formats">
            {doc.files.map((f) => (
              <a key={f.format} className="btn" href={f.href} download={`Sahana_Ravisankar_${doc.title.replace(' ', '_')}.${f.format === 'PDF' ? 'pdf' : 'docx'}`} aria-label={`Download ${doc.title} as ${f.format}`}>
                {f.format} ▼
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
