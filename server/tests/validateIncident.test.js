import test from 'node:test';
import assert from 'node:assert/strict';
import { validateIncidentPayload } from '../middleware/validateIncident.js';

function validate(method, body) {
  let status;
  let response;
  let calledNext = false;

  const result = validateIncidentPayload(
    { method, body },
    {
      status(value) {
        status = value;
        return this;
      },
      json(value) {
        response = value;
        return this;
      },
    },
    () => {
      calledNext = true;
    }
  );

  return { status, response, calledNext, result };
}

test('POST requires non-empty trimmed title and service', () => {
  const result = validate('POST', { title: '  ', service: '' });

  assert.equal(result.status, 400);
  assert.deepEqual(result.response, {
    message: 'Validation failed',
    details: ['title is required', 'service is required'],
  });
  assert.equal(result.calledNext, false);
});

test('POST and PATCH reject unsupported severity and status values', () => {
  for (const method of ['POST', 'PATCH']) {
    const result = validate(method, {
      title: 'Incident',
      service: 'API',
      severity: 'urgent',
      status: 'closed',
    });

    assert.equal(result.status, 400);
    assert.deepEqual(result.response, {
      message: 'Validation failed',
      details: [
        'severity must be one of: low, medium, high, critical',
        'status must be one of: open, investigating, resolved',
      ],
    });
    assert.equal(result.calledNext, false);
  }
});

test('valid POST and partial PATCH payloads call next', () => {
  assert.equal(validate('POST', { title: ' Incident ', service: ' API ' }).calledNext, true);
  assert.equal(validate('PATCH', { status: 'investigating' }).calledNext, true);
});
