import { useState } from 'react';
import { HEXAGRAMS } from '../data/hexagrams.js';
import HexagramCard from './HexagramCard.jsx';

export default function StudyView() {
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');

  const filtered = HEXAGRAMS.filter(h => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      h.name.toLowerCase().includes(q) ||
      h.english.toLowerCase().includes(q) ||
      String(h.number).includes(q)
    );
  });

  if (selected) {
    const staticLines = selected.binary.split('').map(b => b === '1' ? 7 : 8);
    return (
      <div className="view">
        <button className="back-btn" onClick={() => setSelected(null)}>← All Hexagrams</button>
        <HexagramCard hexagram={selected} lines={staticLines} color="gold" showTexts={true} />
        <div className="all-lines-section">
          <div className="section-title">All Lines</div>
          {selected.lines.map((text, i) => (
            <div key={i} className="line-entry">
              <span className="line-num">Line {i + 1}</span>
              <span className="line-text">{text}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="view">
      <div className="study-header">
        <div className="section-title" style={{ marginBottom: 12 }}>64 Hexagrams</div>
        <input
          className="search-input"
          placeholder="Search by name, number, or keyword…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
      <div className="hex-grid">
        {filtered.map(h => {
          const staticLines = h.binary.split('').map(b => b === '1' ? 7 : 8);
          return (
            <button key={h.number} className="hex-tile" onClick={() => setSelected(h)}>
              <HexagramLines lines={staticLines} size="sm" />
              <div className="tile-num">{h.number}</div>
              <div className="tile-name">{h.name}</div>
              <div className="tile-eng">{h.english}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
