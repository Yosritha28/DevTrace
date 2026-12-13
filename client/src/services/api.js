const API_BASE_URL = "http://localhost:5000/api";

// Centralized API request helper
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("devtrace_token");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Attach JWT token when available
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    return data;
  } catch (error) {
    throw new Error(error.message || "Unable to connect to DevTrace server.");
  }
};

// Authentication APIs
export const registerUser = (userData) =>
  apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

export const loginUser = (userData) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(userData),
  });

// Issue APIs
export const getIssues = (filters = {}) => {
  const queryParams = new URLSearchParams(filters).toString();

  return apiRequest(`/issues${queryParams ? `?${queryParams}` : ""}`);
};

export const getIssueById = (issueId) =>
  apiRequest(`/issues/${issueId}`);

export const createIssue = (issueData) =>
  apiRequest("/issues", {
    method: "POST",
    body: JSON.stringify(issueData),
  });

export const updateIssue = (issueId, issueData) =>
  apiRequest(`/issues/${issueId}`, {
    method: "PUT",
    body: JSON.stringify(issueData),
  });

export const deleteIssue = (issueId) =>
  apiRequest(`/issues/${issueId}`, {
    method: "DELETE",
  });

// Comment APIs
export const getComments = (issueId) =>
  apiRequest(`/comments/${issueId}`);

export const addComment = (issueId, text) =>
  apiRequest(`/comments/${issueId}`, {
    method: "POST",
    body: JSON.stringify({ text }),
  });

// Activity history API
export const getIssueActivity = (issueId) =>
  apiRequest(`/activity/${issueId}`);

// Dashboard API
export const getDashboardStats = () =>
  apiRequest("/dashboard/stats");

// Smart Triage API
export const getIssueTriage = (issueId) =>
  apiRequest(`/triage/${issueId}`);