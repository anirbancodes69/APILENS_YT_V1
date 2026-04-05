const BASE_URL = "http://localhost:8000/api";

export const getEndpoints = async (projectId) => {
  const res = await fetch(`${BASE_URL}/endpoints?project_id=${projectId}`);
  return res.json();
};

export const createEndpoint = async (data) => {
  const res = await fetch(`${BASE_URL}/endpoints`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json", // 🔥 THIS FIXES REDIRECT
    },
    body: JSON.stringify(data),
  });

  return res.json();
};