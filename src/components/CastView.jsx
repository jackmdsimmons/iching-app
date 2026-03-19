import { useState, useEffect } from 'react';
import { castHexagram, hexagramBinary, hasChangingLines } from '../cast.js';
import { byBinary } from '../data/hexagrams.js';
import { saveReading } from '../storage.js';
import HexagramCard from './HexagramCard.jsx';
import HexagramLines from './HexagramLines.jsx';

const LINE_LABELS = { 9: 'Old Yang ○', 8: 'Young Yin', 7: 'Young Yang', 6: 'Old Yin ×' };
const LINE_COLORS = { 9: '#facc15', 8: '#6b7280', 7: '#6b7280', 6: '#f87171' };

export default function CastView() {
  const [phase, setPhase] = useState('prompt'); // prompt | casting | result
  const [question, setQuestion] = useState('');
  const [lines, setLines] = useState([]);
  const [castLines, setCastLines] = useState([]); // revealed one by one
  const [primary, setPrimary] = useState(null);
  const [secondary, setSecondary] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (phase !== 'casting') return;
    if (castLines.length >= lines.length) {
      // all lines revealed — show result after short pause
      const t = setTimeout(() => setPhase('result'), 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setCastLines(prev => [...prev, lines[prev.length]]);
    }, 220);
    return () => clearTimeout(t);
  }, [phase, castLines, lines]);

  function startCast() {
    const newLines = castHexagram();
    const primBin = hexagramBinary(newLines, false);
    const secBin  = hexagramBinary(newLines, true);
    const prim = byBinary(primBin);
    const sec  = hasChangingLines(newLines) ? byBinary(secBin) : null;
    setLines(newLines);
    setCastLines([]);
    setPrimary(prim);
    setSecondary(sec);
    setSaved(false);
    setPhase('casting');
  }

  function handleSave() {
    saveReading({
      question,
      lines,
      primaryNumber: primary.number,
      secondaryNumber: secondary?.number ?? null,
    });
    setSaved(true);
  }

  function reset() {
    setPhase('prompt');
    setQuestion('');
    setLines([]);
    setCastLines([]);
    setPrimary(null);
    setSecondary(null);
    setSaved(false);
  }

  if (phase === 'prompt') {
    return (
      <div className="view">
        <div className="oracle-intro">
          <div className="oracle-glyph">☯</div>
          <div className="oracle-title">I Ching</div>
          <div className="oracle-sub">Yarrow Stalk Oracle · Wilhelm Tradition</div>
        </div>
        <div className="prompt-section">
          <label className="prompt-label">Hold your question in mind</label>
          <textarea
            className="prompt-input"
            placeholder="You may write it here, or cast in silence…"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            rows={3}
          />
          <button className="btn-cast" onClick={startCast}>
            Cast the Yarrow Stalks
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'casting') {
    return (
      <div className="view">
        <div className="casting-title">Casting the stalks…</div>
        <div className="casting-lines">
          {castLines.map((val, i) => (
            <div key={i} className="cast-line-row">
              <span className="cast-line-num">Line {i + 1}</span>
              <HexagramLines lines={[...Array(6).fill(8).map((_, j) => j === i ? val : (castLines[j] ?? 8))]} size="sm" />
              <span style={{ color: LINE_COLORS[val], fontSize: 13 }}>{LINE_LABELS[val]}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // result phase
  const changing = lines.map((v, i) => ({ i, v })).filter(({ v }) => v === 6 || v === 9);

  return (
    <div className="view">
      {question && (
        <div className="question-echo">"{question}"</div>
      )}

      <HexagramCard hexagram={primary} lines={lines} color="gold" showTexts={true} />

      {changing.length > 0 && (
        <div className="changing-section">
          <div className="section-title changing-title">Changing Lines</div>
          {changing.map(({ i, v }) => (
            <div key={i} className={`changing-line ${v === 9 ? 'yang' : 'yin'}`}>
              <div className="cl-header">
                Line {i + 1}
                <span className="cl-marker">{v === 9 ? '○ Old Yang' : '× Old Yin'}</span>
              </div>
              <div className="cl-text">{primary.lines[i]}</div>
            </div>
          ))}
        </div>
      )}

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

      <div className="result-actions">
        {!saved ? (
          <button className="btn-save" onClick={handleSave}>Save Reading</button>
        ) : (
          <span className="saved-badge">✓ Saved</span>
        )}
        <button className="btn-again" onClick={reset}>Cast Again</button>
      </div>
    </div>
  );
}
