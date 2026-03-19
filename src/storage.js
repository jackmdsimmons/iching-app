const HISTORY_KEY = 'iching_history';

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
