const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/documents`;

async function getError(response) {
  const data = await response.json().catch(() => null);
  const message = data?.error
    ? `${data.message || "Request failed"}: ${data.error}`
    : data?.message || `Request failed (${response.status})`;
  throw new Error(message);
}

export async function uploadPDF(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    await getError(response);
  }

  const data = await response.json();
  return { data };
}

export async function askQuestion(question, documentId) {
  const response = await fetch(`${API_URL}/ask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question, documentId }),
  });

  if (!response.ok) {
    await getError(response);
  }

  const data = await response.json();
  return { data };
}
