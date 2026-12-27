import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const projectApi = {
  create: (data: any) => api.post('/projects', data),
  list: () => api.get('/projects'),
  get: (id: string) => api.get(`/projects/${id}`),
  startProcessing: (id: string) => api.post(`/projects/${id}/process`),
  getStatus: (id: string) => api.get(`/projects/${id}/process/status`),
};

export const paperApi = {
  list: (projectId: string) => api.get(`/projects/${projectId}/papers`),
  fetch: (projectId: string, data: any) => api.post(`/projects/${projectId}/papers/fetch`, data),
  upload: (projectId: string, formData: FormData) => api.post(`/projects/${projectId}/papers/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

export const conceptApi = {
  get: (projectId: string) => api.get(`/projects/${projectId}/concepts`),
};

export const graphApi = {
  get: (projectId: string) => api.get(`/projects/${projectId}/graph`),
};

export const gapApi = {
  getGaps: (projectId: string) => api.get(`/projects/${projectId}/gaps`),
  getScores: (projectId: string) => api.get(`/projects/${projectId}/scores`),
};

export const roadmapApi = {
  get: (projectId: string) => api.get(`/projects/${projectId}/roadmap`),
  updateStatus: (projectId: string, stepId: string, status: string) => api.put(`/projects/${projectId}/roadmap/${stepId}/status?status_str=${status}`),
};

export const citationApi = {
  list: (projectId: string, style: string = 'IEEE') => api.get(`/projects/${projectId}/citations?style=${style}`),
  generate: (paperId: string, style: string) => api.post('/citations/generate', { paper_id: paperId, style }),
};

export const dashboardApi = {
  getSummary: (projectId: string) => api.get(`/projects/${projectId}/dashboard`),
  comparePapers: (projectId: string, paperIds: string[]) => api.post(`/projects/${projectId}/compare`, { paper_ids: paperIds }),
  generateLitReview: (projectId: string) => api.post('/literature-review/generate', { project_id: projectId }),
};

export const mentorApi = {
  chat: (projectId: string, message: string, mode: string, screenContext: string) => 
    api.post(`/mentor/chat/${projectId}`, { message, mode, screen_context: screenContext }),
};
