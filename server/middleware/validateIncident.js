import { SEVERITIES, STATUSES } from '../models/Incident.js';

/**
 * TODO(Code0 - Task 2):
 * Complete request validation for creating/updating incidents:
 * 1. On POST: require non-empty `title` and `service`.
 * 2. If `severity` is provided, verify it is one of SEVERITIES.
 * 3. If `status` is provided, verify it is one of STATUSES.
 * 4. Return 400 JSON `{ message, details }` when validation fails.
 *
 * Right now this passes requests through so basic Mongoose validation handles them,
 * but custom pre-validation gives cleaner error messages before hitting the DB.
 */
export function validateIncidentPayload(req, res, next) {
  // Reference SEVERITIES and STATUSES when implementing with Code0
  void SEVERITIES;
  void STATUSES;
  next();
}
