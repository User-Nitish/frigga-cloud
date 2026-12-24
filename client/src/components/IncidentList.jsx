export default function IncidentList({ incidents, loading, onStatusChange, onDelete }) {
  if (loading) {
    return <div className="card empty-state">Loading incidents...</div>;
  }

  if (!incidents.length) {
    return (
      <div className="card empty-state">
        No incidents match the current view. Log one above to get started.
      </div>
    );
  }

  return (
    <section className="incident-list">
      {incidents.map((item) => (
        <article key={item._id} className="card incident-card">
          <div className="incident-head">
            <div className="incident-title-wrap">
              <span className={`badge severity-${item.severity}`}>{item.severity}</span>
              <h3>{item.title}</h3>
            </div>
            <span className="service-tag">{item.service}</span>
          </div>

          {item.description && <p className="incident-desc">{item.description}</p>}

          {item.runbookNote && (
            <div className="runbook-box">
              <strong>Runbook:</strong> {item.runbookNote}
            </div>
          )}

          <div className="incident-foot">
            <span className="timestamp">
              Opened {new Date(item.createdAt).toLocaleString()}
              {item.resolvedAt && ` · Resolved ${new Date(item.resolvedAt).toLocaleString()}`}
            </span>

            <div className="incident-controls">
              <select
                aria-label={`Status for ${item.title}`}
                value={item.status}
                onChange={(e) => onStatusChange(item._id, e.target.value)}
                className={`status-select status-${item.status}`}
              >
                <option value="open">Open</option>
                <option value="investigating">Investigating</option>
                <option value="resolved">Resolved</option>
              </select>

              <button
                type="button"
                className="btn-danger"
                onClick={() => onDelete(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
