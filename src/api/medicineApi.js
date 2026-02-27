const BASE_URL = "http://localhost:8080/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

export const getMedicines = async () => {
  const response = await fetch(`${BASE_URL}/medicines`, {
    headers: getAuthHeaders(),
  });

  return response.json();
};

export const createMedicine = async (medicine) => {
  const response = await fetch(`${BASE_URL}/medicines`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(medicine),
  });

  return response.json();
};

export const deleteMedicine = async (id) => {
  await fetch(`${BASE_URL}/medicines/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
};

export const refillMedicine = async (id, quantity) => {
  await fetch(
    `${BASE_URL}/medicines/refill/${id}?quantity=${quantity}`,
    {
      method: "PUT",
      headers: getAuthHeaders(),
    }
  );
};