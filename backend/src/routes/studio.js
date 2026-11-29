import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import {
  ENQUIRY_STATUSES,
  PROJECT_STATUSES,
  createProject,
  listEnquiries,
  listProjects,
  resetStudioData,
  updateEnquiry,
  updateProject,
} from '../data/studio.js';

const router = Router();

// Every studio route requires a valid session token
router.use(requireAuth);

router.get('/projects', (_req, res) => {
  res.json({ projects: listProjects() });
});

router.patch('/projects/:id', (req, res) => {
  const { status } = req.body || {};
  if (!PROJECT_STATUSES.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${PROJECT_STATUSES.join(', ')}.` });
  }
  const project = updateProject(req.params.id, { status });
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  return res.json({ project });
});

router.get('/enquiries', (_req, res) => {
  res.json({ enquiries: listEnquiries() });
});

router.patch('/enquiries/:id', (req, res) => {
  const { status } = req.body || {};
  if (!ENQUIRY_STATUSES.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${ENQUIRY_STATUSES.join(', ')}.` });
  }
  const enquiry = updateEnquiry(req.params.id, { status });
  if (!enquiry) return res.status(404).json({ message: 'Enquiry not found.' });
  return res.json({ enquiry });
});

// Turn a client enquiry into a pending project
router.post('/enquiries/:id/convert', (req, res) => {
  const enquiry = listEnquiries().find((item) => item.id === req.params.id);
  if (!enquiry) return res.status(404).json({ message: 'Enquiry not found.' });
  if (enquiry.projectId) return res.status(409).json({ message: 'This enquiry is already a project.' });

  const project = createProject({
    title: `${enquiry.service} for ${enquiry.name}`,
    client: enquiry.name,
    category: enquiry.service,
    dueDate: enquiry.eventDate,
    budget: 0,
    notes: enquiry.message,
  });
  const updated = updateEnquiry(enquiry.id, { status: 'replied', projectId: project.id });
  return res.status(201).json({ project, enquiry: updated });
});

// Restore the original sample data (used by Settings → "Reset demo data")
router.post('/reset', (_req, res) => {
  resetStudioData();
  res.json({ projects: listProjects(), enquiries: listEnquiries() });
});

export default router;
