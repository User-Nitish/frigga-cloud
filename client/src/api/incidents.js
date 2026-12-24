const BASE_URL = '/api/incidents';

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const details = Array.isArray(data.details) ? `: ${data.details.join(', ')}` : '';
    throw new Error((data.message || 'Request failed') + details);
  }
  return data;
}

export function fetchIncidents(filters = {}) {
  const params = new URLSearchParams();
  if (filters.status && filters.status !== 'all') params.set('status', filters.status);
  if (filters.severity && filters.severity !== 'all') params.set('severity', filters.severity);
  if (filters.q && filters.q.trim()) params.set('q', filters.q.trim());

  const query = params.toString();
  return request(query ? `${BASE_URL}?${query}` : BASE_URL);
}

export function fetchStats() {
  return request(`${BASE_URL}/stats`);
}

export function createIncident(payload) {
  return request(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateIncident(id, payload) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteIncident(id) {
  return request(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
}
