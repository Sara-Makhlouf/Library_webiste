import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { favRepo } from "../repo/favRepo";

export const useFavorites = () => {
  const queryClient = useQueryClient();

  // Get favorites
  const favoritesQuery = useQuery({
    queryKey: ["favorites"],
    queryFn: favRepo.getFavorites,
  });

  // Toggle favorite
  const toggleFavoriteMutation = useMutation({
    mutationFn: (bookId) => favRepo.toggleFavorite(bookId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["favorites"],
      });

      // إذا صفحة الكتب عندها favorite state
      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },
  });

  const toggleFavorite = (bookId) => {
    return toggleFavoriteMutation.mutateAsync(bookId);
  };

  return {
    favorites: favoritesQuery.data ?? [],
    isLoading: favoritesQuery.isLoading,
    isError: favoritesQuery.isError,
    error: favoritesQuery.error,

    refetchFavorites: favoritesQuery.refetch,

    toggleFavorite,
    isToggling: toggleFavoriteMutation.isPending,
    toggleError: toggleFavoriteMutation.error,
  };
};