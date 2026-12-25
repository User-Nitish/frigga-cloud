import { SEVERITIES, STATUSES } from '../models/Incident.js';

export function validateIncidentPayload(req, res, next) {
  const payload = req.body || {};
  const details = [];

  if (req.method === 'POST') {
    for (const field of ['title', 'service']) {
      if (typeof payload[field] !== 'string' || !payload[field].trim()) {
        details.push(`${field} is required`);
      }
    }
  }

  if (
    Object.prototype.hasOwnProperty.call(payload, 'severity') &&
    !SEVERITIES.includes(payload.severity)
  ) {
    details.push(`severity must be one of: ${SEVERITIES.join(', ')}`);
  }

  if (
    Object.prototype.hasOwnProperty.call(payload, 'status') &&
    !STATUSES.includes(payload.status)
  ) {
    details.push(`status must be one of: ${STATUSES.join(', ')}`);
  }

  if (details.length > 0) {
    return res.status(400).json({ message: 'Validation failed', details });
  }

  next();
}
