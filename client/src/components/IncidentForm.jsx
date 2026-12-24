import { useState } from 'react';

const INITIAL_FORM = {
  title: '',
  service: '',
  severity: 'medium',
  description: '',
  runbookNote: '',
};

export default function IncidentForm({ onCreate }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || !form.service.trim()) {
      setError('Both incident title and affected service are required.');
      return;
    }

    try {
      setSubmitting(true);
      await onCreate(form);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card form-card">
      <h2>Log New Incident</h2>
      {error && <div className="alert error">{error}</div>}

      <form onSubmit={handleSubmit} className="incident-form">
        <div className="field-row">
          <label>
            Title *
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Redis connection timeout in checkout"
              maxLength={120}
            />
          </label>
          <label>
            Service *
            <input
              type="text"
              name="service"
              value={form.service}
              onChange={handleChange}
              placeholder="e.g. auth-api, billing-worker"
              maxLength={60}
            />
          </label>
        </div>

        <div className="field-row">
          <label>
            Severity
            <select name="severity" value={form.severity} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </label>
          <label>
            Runbook / Mitigation Note
            <input
              type="text"
              name="runbookNote"
              value={form.runbookNote}
              onChange={handleChange}
              placeholder="e.g. Restart pod or check pool limit"
              maxLength={500}
            />
          </label>
        </div>

        <label>
          Description
          <textarea
            name="description"
            rows={2}
            value={form.description}
            onChange={handleChange}
            placeholder="Observed symptoms, error logs, or affected region..."
            maxLength={1000}
          />
        </label>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Logging...' : 'Create Incident'}
          </button>
        </div>
      </form>
    </section>
  );
}
