import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import StatsBar from './components/StatsBar.jsx';
import IncidentForm from './components/IncidentForm.jsx';
import IncidentList from './components/IncidentList.jsx';
import {
  createIncident,
  deleteIncident,
  fetchIncidents,
  fetchStats,
  updateIncident,
} from './api/incidents.js';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    investigating: 0,
    resolved: 0,
    criticalOpen: 0,
    avgResolutionMins: 0,
  });
  const [filters, setFilters] = useState({ status: 'all', severity: 'all', q: '' });
  const [loading, setLoading] = useState(true);
  const [apiOnline, setApiOnline] = useState(false);
  const [bannerError, setBannerError] = useState('');

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setBannerError('');
      const [listData, statsData] = await Promise.all([
        fetchIncidents(filters),
        fetchStats(),
      ]);
      setIncidents(listData);
      setStats(statsData);
      setApiOnline(true);
    } catch (err) {
      setApiOnline(false);
      setBannerError(err.message || 'Could not reach backend API');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleCreate(payload) {
    await createIncident(payload);
    await loadData();
  }

  async function handleStatusChange(id, status) {
    try {
      await updateIncident(id, { status });
      await loadData();
    } catch (err) {
      setBannerError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteIncident(id);
      await loadData();
    } catch (err) {
      setBannerError(err.message);
    }
  }

  return (
    <div className="app-shell">
      <Header apiOnline={apiOnline} />
      <main className="container">
        {bannerError && <div className="alert error">{bannerError}</div>}
        <StatsBar stats={stats} filters={filters} onFilterChange={setFilters} />
        <IncidentForm onCreate={handleCreate} />
        <IncidentList
          incidents={incidents}
          loading={loading}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}
