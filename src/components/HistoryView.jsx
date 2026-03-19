import { useState } from 'react';
import { loadHistory } from '../storage.js';
import { byNumber } from '../data/hexagrams.js';
import HexagramCard from './HexagramCard.jsx';
import HexagramLines from './HexagramLines.jsx';

export default function HistoryView() {
  const [selected, setSelected] = useState(null);
  const history = loadHistory();
  const recent = [...history].reverse().slice(0, 50);

  if (selected) {
    const entry = selected;
    const primary = byNumber(entry.primary);
    const secondary = entry.secondary ? byNumber(entry.secondary) : null;
    return (
      <div className="view">
        <button className="back-btn" onClick={() => setSelected(null)}>← History</button>
        <div className="history-date">{new Date(entry.date).toLocaleString()}</div>
        {entry.question && <div className="question-echo">"{entry.question}"</div>}
        <HexagramCard
          hexagram={primary}
          lines={entry.lines}
          color="gold"
          showTexts={true}
        />
        {secondary && (
          <div className="resulting-section">
            <div className="section-title resulting-title">Resulting Hexagram</div>
            <HexagramCard
              hexagram={secondary}
              lines={secondary.binary.split('').map(b => b === '1' ? 7 : 8)}
              color="cyan"
              showTexts={true}
            />
          </div>
        )}
      </div>
    );
  }

  if (recent.length === 0) {
    return (
      <div className="view">
        <div className="empty-state">No readings saved yet.</div>
      </div>
    );
  }

  return (
    <div className="view">
      <div className="section-title" style={{ marginBottom: 16 }}>Reading History</div>
      <div className="history-list">
        {recent.map((entry, i) => {
          const primary = byNumber(entry.primary);
          const sec = entry.secondary ? byNumber(entry.secondary) : null;
          const staticLines = primary.binary.split('').map(b => b === '1' ? 7 : 8);
          return (
            <button key={i} className="history-entry" onClick={() => setSelected(entry)}>
              <div className="he-lines">
                <HexagramLines lines={staticLines} size="sm" />
              </div>
              <div className="he-info">
                <div className="he-hexname">
                  {primary.number}. {primary.name}
                  {sec && <span style={{ color: '#888' }}> → {sec.number}. {sec.name}</span>}
                </div>
                {entry.question && <div className="he-question">"{entry.question}"</div>}
                <div className="he-date">{new Date(entry.date).toLocaleDateString()}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

