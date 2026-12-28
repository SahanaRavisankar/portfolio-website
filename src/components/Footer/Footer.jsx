import { name } from '../../data/content.js';
import './Footer.css';

export default function Footer() {
  return <footer className="footer">© {new Date().getFullYear()} {name} · Game saved ✔</footer>;
}
