const ridges = [
  { fill: '#a8432f', d: 'M0 240V150L170 50L300 140L470 20L650 160L820 70L980 150L1160 30L1320 130L1440 80V240Z' },
  { fill: '#5d4a2a', d: 'M0 240V170Q180 80 360 160T720 140T1080 160T1440 120V240Z' },
  { fill: '#17533a', d: 'M0 240V190Q240 130 480 195T960 185T1440 190V240Z' },
];

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="sun" />
      {ridges.map((r) => (
        <svg key={r.fill} className="ridge" viewBox="0 0 1440 240" preserveAspectRatio="none">
          <path fill={r.fill} d={r.d} />
        </svg>
      ))}
    </div>
  );
}
