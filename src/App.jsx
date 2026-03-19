import { useState } from 'react';
import CastView from './components/CastView.jsx';
import StudyView from './components/StudyView.jsx';
import HistoryView from './components/HistoryView.jsx';

const TABS = [
  { id: 'cast',    label: '☯ Oracle' },
  { id: 'study',   label: '☰ Study' },
  { id: 'history', label: '◷ History' },
];

export default function App() {
  const [tab, setTab] = useState('cast');

  return (
    <div className="app">
      <main className="main-scroll">
        {tab === 'cast'    && <CastView />}
        {tab === 'study'   && <StudyView />}
        {tab === 'history' && <HistoryView />}
      </main>
      <nav className="tab-bar">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`tab-btn ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
