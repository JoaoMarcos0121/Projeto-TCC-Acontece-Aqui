import { API_BASE_URL } from "./apiConfig";

async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Ocorreu um erro na API.");
  }
  return data;
}

// busca os eventos em destaques
export const getFeaturedEvents = async () => {
  const response = await fetch(`${API_BASE_URL}/api/events/featured`);
  return handleResponse(response);
};

// registra/cadastra novos usuarios
export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/api/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return handleResponse(response);
};

// valida/autentica um usuario
export const loginUser = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  return handleResponse(response);
};

// pega todos os eventos
export const getAllEvents = async () => {
  const response = await fetch(`${API_BASE_URL}/events`);
  return handleResponse(response);
};

// calendario => AgendaSection e DayCard
export const getEventDates = async () => {
  const response = await fetch(`${API_BASE_URL}/dates`);
  return handleResponse(response);
};

// pega os eventos dos organizadores
export const getOrganizerEvents = async (collaboratorId) => {
  const response = await fetch(
    `${API_BASE_URL}/organizer_events?id_colaborador=${collaboratorId}`
  );
  return handleResponse(response);
};

// criacao de eventos
export const createEvent = async (formData) => {
  const response = await fetch(`${API_BASE_URL}/events`, {
    method: "POST",
    body: formData,
  });
  return handleResponse(response);
};

// excluir eventos
export const deleteEvent = async (eventId) => {
  const response = await fetch(`${API_BASE_URL}/events?id=${eventId}`, {
    method: "DELETE",
  });
  return handleResponse(response);
};

// pegar o evento pelo id
export const getEventById = async (eventId) => {
  const response = await fetch(`${API_BASE_URL}/events?id=${eventId}`);
  return handleResponse(response);
};

// atualizar o evento
export const updateEvent = async (eventData) => {
  // usamos FormData para o caso de a imagem ser atualizada
  const response = await fetch(`${API_BASE_URL}/update_event`, {
    method: "POST",
    body: eventData, // eventData sera um FormData
  });
  return handleResponse(response);
};

// get user id
export const getUserProfile = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/user?id=${userId}`);
  return handleResponse(response);
};

// post user profile
export const updateUserProfile = async (formData) => {
  const response = await fetch(`${API_BASE_URL}/user_update`, {
    method: "POST",
    body: formData,
  });
  return handleResponse(response);
};

// rating por estrelas
export const postReview = async (reviewData, userId) => {
  const dataToSend = { ...reviewData, id_usuario: userId };

  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dataToSend),
  });
  return handleResponse(response);
};

// get resumo
export const getStatsSummary = async (collaboratorId) => {
  const response = await fetch(
    `${API_BASE_URL}/stats_summary?id_colaborador=${collaboratorId}`
  );
  return handleResponse(response);
};

// get categoria
export const getStatsByCategory = async (collaboratorId) => {
  const response = await fetch(
    `${API_BASE_URL}/stats_by_category?id_colaborador=${collaboratorId}`
  );
  return handleResponse(response);
};
