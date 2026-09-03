import api from "../../../core/api/axios";

export const authRepository = {
  login: async (credentials) => {
    const response = await api.post("/login", credentials);

    return response.data;
  },

  sendOtp: async (email) => {
    const response = await api.post("/send-otp", {
      email,
    });

    return response.data;
  },

  register: async (userData) => {
    const response = await api.post("/register", userData);

    return response.data;
  },

  logout: async () => {
    const response = await api.post("/logout");

    return response.data;
  },
};