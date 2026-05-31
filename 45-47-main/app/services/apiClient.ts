import axios from "axios";

import { API_URL } from "~/config";

// Единый axios-клиент для общения frontend с Flask API.
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Общий обработчик ошибок: выводим подробности в консоль и пробрасываем ошибку дальше.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  },
);

export default apiClient;
