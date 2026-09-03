import api from "../../../core/api/axios";

export const profileRepo = {
  getProfile: async () => {
    const response = await api.get("/customer");
    return response.data?.data ?? response.data;
  },

  editProfile: async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        formData.append(key, value);
      }
    });

   
    const response = await api.put("/customer", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data?.data ?? response.data;
  },
};