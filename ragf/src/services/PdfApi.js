const API_URL = "http://localhost:5000/api/documents";

async function getError(response) {
  const data = await response.json().catch(() => null);
  throw new Error(data?.message || "Request failed");
}

export async function uploadPDF(file) {
  const formData = new FormData();
  formData.append("pdf", file);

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