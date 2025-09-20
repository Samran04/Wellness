import { useEffect, useState } from 'react';

const moods = [
  { v: 1, label: 'Very Low', emoji: '😞' },
  { v: 2, label: 'Low', emoji: '☁️' },
  { v: 3, label: 'Okay', emoji: '🙂' },
  { v: 4, label: 'Good', emoji: '😊' },
  { v: 5, label: 'Very Good', emoji: '🌟' },
];

export default function Checkin() {
  const [value, setValue] = useState(3);
  const [note, setNote] = useState('');
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('checkins') || '[]');
    setRecent(saved.slice(-5).reverse());
  }, []);

  function save() {
    const entry = { ts: Date.now(), value, note: note.trim() };
    const all = JSON.parse(localStorage.getItem('checkins') || '[]');
    all.push(entry);
    localStorage.setItem('checkins', JSON.stringify(all));
    setNote('');
    const latest = all.slice(-5).reverse();
    setRecent(latest);
    alert('Saved locally.');
  }

  return (
    <section className="panel">
      <h2>How are you feeling?</h2>
      <div className="mood-row">
        {moods.map(m => (
          <button
            key={m.v}
            className={`mood ${value === m.v ? 'active' : ''}`}
            onClick={() => setValue(m.v)}
          >
            <span className="emoji">{m.emoji}</span>
            <span>{m.label}</span>
          </button>
        ))}
      </div>

      <textarea
        placeholder="Add a short note (optional)"
        value={note}
        onChange={e => setNote(e.target.value)}
        rows={3}
      />
      <button className="primary" onClick={save}>Save check‑in</button>

      <h3>Last 5 check‑ins</h3>
      <ul className="list">
        {recent.length === 0 && <li>No entries yet.</li>}
        {recent.map((e, i) => (
          <li key={i}>
            <span>{new Date(e.ts).toLocaleString()}</span>
            <span> • {moods[e.value - 1]?.label}</span>
            {e.note && <span> — {e.note}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
