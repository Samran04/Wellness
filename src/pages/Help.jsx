export default function Help() {
  const helplines = [
    { name: 'Vandrevala Foundation (24x7)', tel: '9999666555' },
    { name: 'AASRA (24x7)', tel: '9820466726' },
    { name: 'Kiran (Govt. MH Helpline)', tel: '18005990019' },
  ];
  return (
    <section className="panel">
      <h2>You’re not alone</h2>
      <p>If you’re in danger or thinking of self‑harm, consider calling a helpline now.</p>

      <div className="list">
        {helplines.map(h => (
          <a key={h.tel} className="helpline" href={`tel:${h.tel}`}>
            📞 {h.name} — {h.tel}
          </a>
        ))}
      </div>

      <a className="sos" href="tel:112">SOS 112 (Emergency)</a>

      <p className="note">
        This app offers support, not medical care. In emergencies, call local services or a trusted person.
      </p>
    </section>
  );
}
