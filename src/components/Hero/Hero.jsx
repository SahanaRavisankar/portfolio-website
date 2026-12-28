import { name, tagline } from '../../data/content.js';
import Terminal from '../Terminal/Terminal.jsx';
import Scene from './Scene.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <div className="hero" id="home">
      <Scene />
      <h1>PLAYER ONE:<br />{name.toUpperCase()}</h1>
      <p>{tagline}</p>
      <Terminal />
    </div>
  );
}
