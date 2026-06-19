// API Client for SocialShield platform

// In a real production build, this would point to the deployed Render backend URL.
// We default to the relative host or a fallback, making it easy to swap in production.
const RENDER_BACKEND_URL = 'https://social-shield-app-backend.onrender.com'; // Production URL
const LOCAL_BACKEND_URL = 'http://localhost:5000';

export const getBaseUrl = (): string => {
  if (typeof window !== 'undefined') {
    // If we are running in the browser, check if there is an environment variable or localStorage override
    const envUrl = process.env.NEXT_PUBLIC_API_URL;
    if (envUrl) return envUrl;
    
    // Check if the current host is localhost; if not, assume we connect to our production Render backend
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return LOCAL_BACKEND_URL;
    }
    return RENDER_BACKEND_URL;
  }
  return RENDER_BACKEND_URL;
};

const getHeaders = () => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('socialshield_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return headers;
};

const getMultipartHeaders = () => {
  const headers: Record<string, string> = {};
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('socialshield_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return headers;
};

const handleResponse = async (response: Response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'API request failed.');
  }
  return data;
};

export const api = {
  // Auth API
  async login(payload: any) {
    const res = await fetch(`${getBaseUrl()}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async register(payload: any) {
    const res = await fetch(`${getBaseUrl()}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async getMe() {
    const res = await fetch(`${getBaseUrl()}/api/auth/me`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async verifyEmail(token: string) {
    const res = await fetch(`${getBaseUrl()}/api/auth/verify-email?token=${token}`, {
      method: 'GET',
    });
    return handleResponse(res);
  },

  async forgotPassword(email: string) {
    const res = await fetch(`${getBaseUrl()}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return handleResponse(res);
  },

  async resetPassword(payload: any) {
    const res = await fetch(`${getBaseUrl()}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  // Scans API
  async scanText(text: string) {
    const res = await fetch(`${getBaseUrl()}/api/scans/text`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ text }),
    });
    return handleResponse(res);
  },

  async scanUrl(url: string) {
    const res = await fetch(`${getBaseUrl()}/api/scans/url`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ url }),
    });
    return handleResponse(res);
  },

  async scanImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch(`${getBaseUrl()}/api/scans/image`, {
      method: 'POST',
      headers: getMultipartHeaders(),
      body: formData,
    });
    return handleResponse(res);
  },

  async getScanHistory() {
    const res = await fetch(`${getBaseUrl()}/api/scans/history`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Analytics API
  async getAnalytics() {
    const res = await fetch(`${getBaseUrl()}/api/analytics/dashboard`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admin / Analyst API
  async adminGetUsers() {
    const res = await fetch(`${getBaseUrl()}/api/admin/users`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async adminUpdateUser(userId: string, payload: any) {
    const res = await fetch(`${getBaseUrl()}/api/admin/users/${userId}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async adminDeleteUser(userId: string) {
    const res = await fetch(`${getBaseUrl()}/api/admin/users/${userId}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async adminGetThreats() {
    const res = await fetch(`${getBaseUrl()}/api/admin/threats`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async submitThreatReport(payload: any) {
    const res = await fetch(`${getBaseUrl()}/api/admin/threats`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async adminUpdateThreatStatus(threatId: string, status: string) {
    const res = await fetch(`${getBaseUrl()}/api/admin/threats`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ id: threatId, status }),
    });
    return handleResponse(res);
  },

  async adminGetSystemHealth() {
    const res = await fetch(`${getBaseUrl()}/api/admin/system-health`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  }
};
