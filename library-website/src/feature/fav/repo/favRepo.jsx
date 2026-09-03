import api from "../../../core/api/axios";

export const favRepo = {
  // GET /favorites
  getFavorites: async () => {
    const response = await api.get("/favorites");

    const data = response.data;

    // يدعم أكثر من شكل ممكن للـ Laravel response
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.data)) {
      return data.data;
    }

    if (Array.isArray(data?.favorites)) {
      return data.favorites;
    }

    if (Array.isArray(data?.data?.favorites)) {
      return data.data.favorites;
    }

    return [];
  },

  // POST /favorites/toggle
  toggleFavorite: async (bookId) => {
    const response = await api.post("/favorites/toggle", {
      book_id: bookId,
    });

    return response.data?.data ?? response.data;
  },
};