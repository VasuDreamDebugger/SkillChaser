import axios from "axios";

export const backendUrl =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

let getAuthToken = null;

export const setAuthTokenProvider = (provider) => {
  getAuthToken = provider;
};

export const normalizeApiError = (error) => {
  const responseMessage = error?.response?.data?.message;

  if (typeof responseMessage === "string") return responseMessage;
  if (responseMessage?.message) return responseMessage.message;
  if (error?.message) return error.message;

  return "An unexpected error occurred. Please try again.";
};

const publicApi = axios.create({
  baseURL: backendUrl,
  timeout: 30000,
});

const authApi = axios.create({
  baseURL: backendUrl,
  timeout: 30000,
});

authApi.interceptors.request.use(
  async (config) => {
    if (getAuthToken) {
      const token = await getAuthToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const addResponseInterceptor = (instance) => {
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.code === "ERR_CANCELED") return Promise.reject(error);

      const status = error?.response?.status;
      if (status === 401) {
        error.normalizedMessage =
          "Your session has expired. Please sign in again.";
      } else {
        error.normalizedMessage = normalizeApiError(error);
      }
      return Promise.reject(error);
    }
  );
};

addResponseInterceptor(publicApi);
addResponseInterceptor(authApi);

export { publicApi, authApi };
