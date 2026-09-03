import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { bookRepo } from "../repo/booksRepo";

export const useBooks = (params = {}) => {
  const query = useQuery({
    queryKey: ["books", params],
    queryFn: () => bookRepo.getBooks(params),
  });

  return {
    books: query.data?.books ?? [],
    pagination: query.data?.pagination ?? null,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetchBooks: query.refetch,
  };
};

export const useBookDetails = (id) => {
  const query = useQuery({
    queryKey: ["book", id],

    queryFn: () => bookRepo.getBookDetails(id),

    enabled: Boolean(id),
  });

  return {
    book: query.data ?? null,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetchBook: query.refetch,
  };
};

export const useTopBorrowedBooks = () => {
  const query = useQuery({
    queryKey: ["top-borrowed-books"],

    queryFn: bookRepo.getTopBorrowedBooks,
  });

  return {
    books: query.data ?? [],

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
  };
};

export const useRateBook = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ bookId, rate }) =>
      bookRepo.rateBook({
        bookId,
        rate,
      }),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["book", variables.bookId],
      });

      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },
  });

  return {
    rateBook: mutation.mutateAsync,

    isRating: mutation.isPending,

    ratingError: mutation.error,
  };
};