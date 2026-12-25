export default function StatsBar({ stats, filters, onFilterChange }) {
  const currentFilters = filters || {};
  const statCards = [
    { label: 'Total Incidents', value: stats?.total ?? 0 },
    { label: 'Open', value: stats?.open ?? 0 },
    { label: 'Critical Open', value: stats?.criticalOpen ?? 0 },
    { label: 'Avg Resolution Mins', value: stats?.avgResolutionMins ?? 0 },
  ];

  function updateFilter(key, value) {
    onFilterChange({ ...currentFilters, [key]: value });
  }

  return (
    <section aria-label="Incident statistics and filters">
      <div className="stats-grid">
        {statCards.map(({ label, value }) => (
          <div className="stat-card" key={label}>
            <div className="stat-label">{label}</div>
            <div className="stat-value">{value}</div>
          </div>
        ))}
      </div>

      <div className="filter-bar">
        <input
          type="search"
          aria-label="Search incidents"
          placeholder="Search incidents..."
          value={currentFilters.q ?? ''}
          onChange={(event) => updateFilter('q', event.target.value)}
        />
        <select
          aria-label="Filter by status"
          value={currentFilters.status ?? 'all'}
          onChange={(event) => updateFilter('status', event.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
        </select>
        <select
          aria-label="Filter by severity"
          value={currentFilters.severity ?? 'all'}
          onChange={(event) => updateFilter('severity', event.target.value)}
        >
          <option value="all">All severities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </div>
    </section>
  );
}
