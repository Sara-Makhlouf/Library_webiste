import api from "../../../core/api/axios";

export const cartRepo = {
  getCart: async () => {
    const response = await api.get("/cart");

    return response.data?.data ?? response.data;
  },

  addToCart: async ({ bookId, type = "borrow" }) => {
    const response = await api.post("/cart/add", {
      book_id: bookId,
      type,
    });

    return response.data?.data ?? response.data;
  },

  removeFromCart: async (id) => {
    const response = await api.delete(`/cart/remove/${id}`);

    return response.data?.data ?? response.data;
  },

  clearCart: async () => {
    const response = await api.delete("/cart/clear");

    return response.data?.data ?? response.data;
  },

  checkout: async ({ paymentMethod = "cash", isDelivery = false }) => {
    const response = await api.post("/cart/checkout", {
      payment_method: paymentMethod,
      is_delivery: isDelivery,
    });

    return response.data?.data ?? response.data;
  },
};