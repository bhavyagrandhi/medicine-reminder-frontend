const BASE_URL = "http://localhost:8080/api";

/* ============================
   MEDICINE APIs
============================ */

export const getMedicines = async () => {
  const response = await fetch(`${BASE_URL}/medicines`);
  return response.json();
};

export const createMedicine = async (medicine) => {
  const response = await fetch(`${BASE_URL}/medicines`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(medicine),
  });
  return response.json();
};

export const updateMedicine = async (id, medicine) => {
  const response = await fetch(`${BASE_URL}/medicines/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(medicine),
  });
  return response.json();
};

export const deleteMedicine = async (id) => {
  await fetch(`${BASE_URL}/medicines/${id}`, {
    method: "DELETE",
  });
};

export const refillMedicine = async (id, quantity) => {
  await fetch(
    `${BASE_URL}/medicines/refill/${id}?quantity=${quantity}`,
    {
      method: "PUT",
    }
  );
};

/* ============================
   USER APIs
============================ */

export const getUsers = async () => {
  const response = await fetch(`${BASE_URL}/users`);
  return response.json();
};

export const createUser = async (user) => {
  const response = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return response.json();
};

export const updateUser = async (id, user) => {
  const response = await fetch(`${BASE_URL}/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return response.json();
};

export const deleteUser = async (id) => {
  await fetch(`${BASE_URL}/users/${id}`, {
    method: "DELETE",
  });
};