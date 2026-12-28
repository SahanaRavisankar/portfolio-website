import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { contact } from '../../data/content.js';
import Section from '../Section/Section.jsx';
import ContactForm from './ContactForm.jsx';
import './Contact.css';

const icons = { LinkedIn: FaLinkedin, GitHub: FaGithub, LeetCode: SiLeetcode };

export default function Contact() {
  return (
    <Section id="contact" gate={{ color: '#ffd23f', icon: '⚑', label: 'FINAL LEVEL' }} seed={3} wrapClass="contact">
      <div>
        <p className="tag">MULTIPLAYER MODE</p>
        <h2>Join my party?</h2>
        <p>Got a role, a project or an idea? Send a message.</p>
        <ul className="links">
          <li><a href={`mailto:${contact.email}`}><FaEnvelope aria-hidden="true" />{contact.email}</a></li>
          {contact.links.map(({ label, href }) => {
            const Icon = icons[label];
            return <li key={label}><a href={href} target="_blank" rel="noreferrer"><Icon aria-hidden="true" />{label}</a></li>;
          })}
        </ul>
      </div>
      <ContactForm />
    </Section>
  );
}
