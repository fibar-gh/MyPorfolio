const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getToken = () => sessionStorage.getItem('portfolioToken');

async function request(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
  return data;
}

export const api = {
  login: credentials => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getMe: () => request('/auth/me'),
  getProjects: () => request('/projects'),
  createProject: project => request('/projects', { method: 'POST', body: JSON.stringify(project) }),
  updateProject: (id, project) => request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(project) }),
  deleteProject: id => request(`/projects/${id}`, { method: 'DELETE' }),
  sendMessage: message => request('/messages', { method: 'POST', body: JSON.stringify(message) }),
  getMessages: () => request('/messages')
};
