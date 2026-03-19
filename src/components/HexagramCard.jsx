import HexagramLines from './HexagramLines.jsx';
import { trigrams } from '../data/hexagrams.js';

export default function HexagramCard({ hexagram, lines, color = 'gold', showTexts = true }) {
  const tri = trigrams(hexagram);
  const accent = color === 'gold' ? '#d4a843' : '#67e8f9';
  const accentDim = color === 'gold' ? '#92681a' : '#164e63';

  return (
    <div className="hcard">
      <div className="hcard-header" style={{ borderColor: accentDim }}>
        <span style={{ color: accent, fontWeight: 700 }}>
          {hexagram.number}. {hexagram.name}
        </span>
        <span style={{ color: '#888', fontStyle: 'italic' }}> · {hexagram.english}</span>
      </div>

      <div className="hcard-body">
        <div className="hcard-lines">
          <HexagramLines lines={lines} />
        </div>
        <div className="hcard-info">
          <div style={{ color: '#6dd' }}>
            <div>{tri.upper.symbol} {tri.upper.element} ({tri.upper.name})</div>
            <div style={{ color: '#444', margin: '4px 0' }}>───────────</div>
            <div>{tri.lower.symbol} {tri.lower.element} ({tri.lower.name})</div>
          </div>
        </div>
      </div>

      {showTexts && (
        <>
          <div className="text-block" style={{ borderColor: accentDim }}>
            <div className="text-label" style={{ color: accent }}>Judgment</div>
            <div className="text-body">{hexagram.judgment}</div>
          </div>
          <div className="text-block" style={{ borderColor: '#2a2a2a' }}>
            <div className="text-label" style={{ color: '#888' }}>Image</div>
            <div className="text-body">{hexagram.image}</div>
          </div>
        </>
      )}
    </div>
  );
}
