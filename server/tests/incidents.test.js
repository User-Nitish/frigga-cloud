import test from 'node:test';
import assert from 'node:assert/strict';

const apiUrl = (process.env.TEST_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

test('GET /api/health returns an OK status', async () => {
  const response = await fetch(`${apiUrl}/api/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, 'ok');
});

test('POST /api/incidents without a title returns 400', async () => {
  const response = await fetch(`${apiUrl}/api/incidents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ service: 'integration-test-service' }),
  });
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.equal(body.message, 'Validation failed');
  assert.ok(body.details.includes('title is required'));
});

test('an incident can be created, listed, resolved, and deleted', async (t) => {
  let incidentId;
  t.after(async () => {
    if (incidentId) {
      await fetch(`${apiUrl}/api/incidents/${incidentId}`, { method: 'DELETE' });
    }
  });

  const title = `Integration test incident ${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const createResponse = await fetch(`${apiUrl}/api/incidents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title,
      service: 'integration-test-service',
      severity: 'high',
      description: 'Created by the incident integration test',
    }),
  });

  assert.equal(createResponse.status, 201);
  const created = await createResponse.json();
  assert.ok(created._id);
  assert.equal(created.title, title);
  incidentId = created._id;

  const listResponse = await fetch(`${apiUrl}/api/incidents`);
  assert.equal(listResponse.status, 200);
  const incidents = await listResponse.json();
  assert.ok(Array.isArray(incidents));
  assert.ok(incidents.some((incident) => incident._id === incidentId));

  const updateResponse = await fetch(`${apiUrl}/api/incidents/${incidentId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'resolved' }),
  });

  assert.equal(updateResponse.status, 200);
  const updated = await updateResponse.json();
  assert.equal(updated.status, 'resolved');
  assert.ok(updated.resolvedAt);
  assert.ok(Number.isFinite(Date.parse(updated.resolvedAt)));

  const deleteResponse = await fetch(`${apiUrl}/api/incidents/${incidentId}`, {
    method: 'DELETE',
  });

  assert.equal(deleteResponse.status, 200);
  incidentId = undefined;

  const finalListResponse = await fetch(`${apiUrl}/api/incidents`);
  assert.equal(finalListResponse.status, 200);
  const remainingIncidents = await finalListResponse.json();
  assert.ok(!remainingIncidents.some((incident) => incident._id === created._id));
});
