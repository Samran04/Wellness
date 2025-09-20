import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="card-grid">
      <Link className="card" to="/checkin">
        <h2>Check‑in</h2>
        <p>1–2 taps to note mood. Add a short note.</p>
      </Link>
      <Link className="card" to="/calm">
        <h2>Calm</h2>
        <p>1–3 minute breathing timer.</p>
      </Link>
      <Link className="card" to="/help">
        <h2>Help</h2>
        <p>One‑tap helplines and SOS.</p>
      </Link>
    </section>
  );
}
