import api from "../../../core/api/axios";

export const bookRepo = {
  getBooks: async (params = {}) => {
    const response = await api.get("/books", {
      params,
    });

    const data = response.data;

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.books)) return data.books;
    if (Array.isArray(data?.data?.books)) return data.data.books;

    return [];
  },

  getBookDetails: async (id) => {
    const response = await api.get(`/books/${id}`);

    return response.data?.data ?? response.data;
  },

  getTopBorrowedBooks: async () => {
    const response = await api.get("/books/top-borrowed");

    const data = response.data;

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.books)) return data.books;

    return [];
  },

  rateBook: async ({ bookId, rate }) => {
    const response = await api.post("/books/rate", {
      book_id: bookId,
      rate,
    });

    return response.data?.data ?? response.data;
  },
};