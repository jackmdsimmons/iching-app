const HISTORY_KEY = 'iching_history';

export function exportBackup() {
  const history = loadHistory();
  const data = { version: 1, exported: new Date().toISOString(), history };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `iching-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importBackup(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        const incoming = Array.isArray(data.history) ? data.history : data;
        const existing = loadHistory();
        // merge by date, deduplicate
        const merged = [...existing];
        for (const entry of incoming) {
          if (!merged.find(x => x.date === entry.date)) merged.push(entry);
        }
        merged.sort((a, b) => a.date.localeCompare(b.date));
        localStorage.setItem(HISTORY_KEY, JSON.stringify(merged));
        resolve(incoming.length);
      } catch {
        reject(new Error('Invalid backup file'));
      }
    };
    reader.readAsText(file);
  });
}

export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveReading({ question, lines, primaryNumber, secondaryNumber }) {
  const history = loadHistory();
  history.push({
    date: new Date().toISOString(),
    question,
    lines,
    primary: primaryNumber,
    secondary: secondaryNumber ?? null,
  });
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}
