import api from './client.js';

export const fetchProjects = () => api.get('/studio/projects').then(({ data }) => data.projects);

export const fetchEnquiries = () => api.get('/studio/enquiries').then(({ data }) => data.enquiries);

export const patchProjectStatus = (id, status) =>
  api.patch(`/studio/projects/${id}`, { status }).then(({ data }) => data.project);

export const patchEnquiryStatus = (id, status) =>
  api.patch(`/studio/enquiries/${id}`, { status }).then(({ data }) => data.enquiry);

export const convertEnquiryToProject = (id) =>
  api.post(`/studio/enquiries/${id}/convert`).then(({ data }) => data);

export const resetDemoData = () => api.post('/studio/reset').then(({ data }) => data);
