import { useEffect, useRef, useState } from 'react';

export default function Calm() {
  const [seconds, setSeconds] = useState(60);
  const [left, setLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const tRef = useRef(null);

  useEffect(() => {
    setLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (!running) return;
    tRef.current = setInterval(() => {
      setLeft(prev => {
        if (prev <= 1) {
          clearInterval(tRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(tRef.current);
  }, [running]);

  function reset() {
    clearInterval(tRef.current);
    setLeft(seconds);
    setRunning(false);
  }

  return (
    <section className="panel">
      <h2>Breathing timer</h2>
      <div className="seg">
        <label>Duration</label>
        <div className="btn-row">
          {[60, 120, 180].map(s => (
            <button key={s}
              className={`chip ${seconds === s ? 'active' : ''}`}
              onClick={() => { setSeconds(s); setLeft(s); }}
            >{s/60} min</button>
          ))}
        </div>
      </div>

      <div className="timer">{left}s</div>

      <div className="btn-row">
        {!running
          ? <button className="primary" onClick={() => setRunning(true)}>Start</button>
          : <button onClick={() => setRunning(false)}>Pause</button>}
        <button onClick={reset}>Reset</button>
      </div>

      <p className="hint">Inhale 4s • Hold 4s • Exhale 6s. Repeat gently.</p>
    </section>
  );
}
