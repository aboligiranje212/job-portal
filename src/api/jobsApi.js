const API_URL = "http://localhost:3001/jobs";

export async function getJobs() {
  const response = await fetch(API_URL);
  return response.json();
}

export async function addJob(job) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(job),
  });

  return response.json();
}

export async function deleteJob(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}

export async function getJob(id) {
  const response = await fetch(`${API_URL}/${id}`);
  return response.json();
}

export async function updateJob(id, job) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(job),
  });

  return response.json();
}