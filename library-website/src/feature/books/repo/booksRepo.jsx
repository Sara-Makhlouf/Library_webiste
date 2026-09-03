import api from "../../../core/api/axios";

export const bookRepo = {
  getBooks: async (params = {}) => {
    const response = await api.get("/books", {
      params,
    });

    const responseData = response.data;

    // Laravel pagination:
    // {
    //   status: "success",
    //   data: {
    //      current_page: 1,
    //      data: [...]
    //   }
    // }

    if (Array.isArray(responseData?.data?.data)) {
      return {
        books: responseData.data.data,
        pagination: {
          currentPage: responseData.data.current_page,
          lastPage: responseData.data.last_page,
          perPage: responseData.data.per_page,
          total: responseData.data.total,
          nextPageUrl: responseData.data.next_page_url,
          prevPageUrl: responseData.data.prev_page_url,
        },
      };
    }

    // Fallback لو تغير شكل الـ API
    if (Array.isArray(responseData?.data)) {
      return {
        books: responseData.data,
        pagination: null,
      };
    }

    if (Array.isArray(responseData)) {
      return {
        books: responseData,
        pagination: null,
      };
    }

    return {
      books: [],
      pagination: null,
    };
  },

  getBookDetails: async (id) => {
    const response = await api.get(`/books/${id}`);

    return response.data?.data ?? null;
  },

  getTopBorrowedBooks: async () => {
    const response = await api.get("/books/top-borrowed");

    const data = response.data;

    if (Array.isArray(data?.data)) {
      return data.data;
    }

    if (Array.isArray(data)) {
      return data;
    }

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