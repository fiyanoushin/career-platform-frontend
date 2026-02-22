import axios from "axios";
function getCSRFToken() {
  const name = "csrftoken";
  const cookies = document.cookie.split(";");

  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.startsWith(name + "=")) {
      return cookie.substring(name.length + 1);
    }
  }
  return null;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const csrfToken = getCSRFToken();

  if (
    csrfToken &&
    ["post", "put", "patch", "delete"].includes(
      config.method?.toLowerCase()
    )
  ) {
    config.headers["X-CSRFToken"] = csrfToken;
  }

  return config;
});

export const analyzeResume = (resumeId) =>
  api.post(`/analysis/${resumeId}/analyze/`);

export const calculateSkillGap = (resumeId, dreamJob) =>
  api.post(`/analysis/${resumeId}/skill-gap/`, {
    dream_job: dreamJob,
  });

export const getCourseRecommendations = (skillGapId) =>
  api.get(`/recommendations/courses/${skillGapId}/`);

export const predictCareer = (resumeId) =>
  api.post(`/recommendations/career/${resumeId}/`);

export const getJobRecommendations = (resumeId, minMatch) =>
  api.post(`/recommendations/jobs/${resumeId}/`, {
    min_match: minMatch,
  });

export const getAdminMetrics = () =>
  api.get(`/admin/metrics/`);

export default api;