const pineSpots = [['left', 1, 72], ['left', 6, 80], ['right', 2, 6], ['right', 7, 12]];

const place = (side, offset, top) => ({ [side]: `${offset}%`, top: `${top}%`, animationDelay: `-${top % 5}s` });

// Pine trees and fireflies; `seed` varies the firefly positions per section.
export default function Decor({ pines, seed }) {
  return (
    <>
      {pines && pineSpots.map(([side, offset, top]) => (
        <div key={top} className="pine" style={place(side, offset, top)} aria-hidden="true" />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} className="fly" style={place(i % 2 ? 'left' : 'right', 3 + ((i * 13 + seed * 5) % 20), 8 + ((i * 29 + seed * 11) % 84))} aria-hidden="true" />
      ))}
    </>
  );
}
