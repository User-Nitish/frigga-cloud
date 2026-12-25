import { Incident } from '../models/Incident.js';

export async function listIncidents(req, res, next) {
  try {
    const { status, severity, q } = req.query;
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }
    if (severity && severity !== 'all') {
      filter.severity = severity;
    }
    if (q && q.trim()) {
      const regex = new RegExp(q.trim(), 'i');
      filter.$or = [{ title: regex }, { service: regex }, { description: regex }];
    }

    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    next(err);
  }
}

export async function createIncident(req, res, next) {
  try {
    const { title, service, severity, description, runbookNote } = req.body;
    const incident = await Incident.create({
      title,
      service,
      severity,
      description,
      runbookNote,
    });
    res.status(201).json(incident);
  } catch (err) {
    next(err);
  }
}

export async function updateIncident(req, res, next) {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    // Keep resolvedAt in sync when an incident is resolved or reopened
    if (updates.status === 'resolved') {
      updates.resolvedAt = new Date();
    } else if (updates.status && updates.status !== 'resolved') {
      updates.resolvedAt = null;
    }

    const incident = await Incident.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json(incident);
  } catch (err) {
    next(err);
  }
}

export async function deleteIncident(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Incident.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json({ message: 'Incident deleted', id: deleted._id });
  } catch (err) {
    next(err);
  }
}

export async function getIncidentStats(_req, res, next) {
  try {
    const [stats] = await Incident.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          open: { $sum: { $cond: [{ $eq: ['$status', 'open'] }, 1, 0] } },
          investigating: {
            $sum: { $cond: [{ $eq: ['$status', 'investigating'] }, 1, 0] },
          },
          resolved: { $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] } },
          criticalOpen: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ['$severity', 'critical'] },
                    { $ne: ['$status', 'resolved'] },
                  ],
                },
                1,
                0,
              ],
            },
          },
          avgResolutionMins: {
            $avg: {
              $cond: [
                {
                  $and: [
                    { $eq: ['$status', 'resolved'] },
                    { $ne: ['$resolvedAt', null] },
                  ],
                },
                { $divide: [{ $subtract: ['$resolvedAt', '$createdAt'] }, 60000] },
                null,
              ],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          total: 1,
          open: 1,
          investigating: 1,
          resolved: 1,
          criticalOpen: 1,
          avgResolutionMins: {
            $ifNull: [{ $round: ['$avgResolutionMins', 0] }, 0],
          },
        },
      },
    ]);

    res.json(
      stats || {
        total: 0,
        open: 0,
        investigating: 0,
        resolved: 0,
        criticalOpen: 0,
        avgResolutionMins: 0,
      }
    );
  } catch (err) {
    next(err);
  }
}
