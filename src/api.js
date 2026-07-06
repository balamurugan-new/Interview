const BASE = "/api";

function getToken() {
  return localStorage.getItem("token");
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data;
}

export const api = {
  register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),

  getQuestions: (category, difficulty) =>
    request(`/questions/${category}${difficulty ? `?difficulty=${difficulty}` : ""}`),
  submitAnswer: (category, questionId, selectedIndex) =>
    request(`/questions/${category}/submit`, {
      method: "POST",
      body: JSON.stringify({ questionId, selectedIndex }),
    }),

  getProgress: () => request("/progress"),
  getLeaderboard: () => request("/leaderboard"),

  getDaily: () => request("/daily"),
  submitDaily: (selectedIndex) =>
    request("/daily/submit", { method: "POST", body: JSON.stringify({ selectedIndex }) }),

  startInterview: (role) => request("/interview/start", { method: "POST", body: JSON.stringify({ role }) }),
  answerInterview: (sessionId, answer) =>
    request("/interview/answer", { method: "POST", body: JSON.stringify({ sessionId, answer }) }),
};
