import { Router } from 'express';
import {
  listIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
  getIncidentStats,
} from '../controllers/incidentController.js';
import { validateIncidentPayload } from '../middleware/validateIncident.js';

const router = Router();

router.get('/stats', getIncidentStats);
router.get('/', listIncidents);
router.post('/', validateIncidentPayload, createIncident);
router.patch('/:id', validateIncidentPayload, updateIncident);
router.delete('/:id', deleteIncident);

export default router;
