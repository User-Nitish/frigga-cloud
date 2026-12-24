export default function Header({ apiOnline }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <span className="brand-dot" />
          <div>
            <h1>PulseLog</h1>
            <p className="subtitle">Service Incident &amp; Runbook Tracker</p>
          </div>
        </div>
        <span className={`health-pill ${apiOnline ? 'online' : 'offline'}`}>
          {apiOnline ? 'API Connected' : 'API Offline'}
        </span>
      </div>
    </header>
  );
}
