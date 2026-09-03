import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { cartRepo } from "../repo/cartRepo";

export const useCart = () => {
  const queryClient = useQueryClient();

  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: cartRepo.getCart,
  });

  const addMutation = useMutation({
    mutationFn: cartRepo.addToCart,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      });

      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },
  });

  const removeMutation = useMutation({
    mutationFn: cartRepo.removeFromCart,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },
  });

  const clearMutation = useMutation({
    mutationFn: cartRepo.clearCart,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: cartRepo.checkout,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      });

      queryClient.invalidateQueries({
        queryKey: ["my-bills"],
      });

      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });
    },
  });

  return {
    cart: cartQuery.data,

    isLoading: cartQuery.isLoading,
    isError: cartQuery.isError,
    error: cartQuery.error,

    refetchCart: cartQuery.refetch,

    addToCart: addMutation.mutateAsync,
    isAdding: addMutation.isPending,
    addError: addMutation.error,

    removeFromCart: removeMutation.mutateAsync,
    isRemoving: removeMutation.isPending,

    clearCart: clearMutation.mutateAsync,
    isClearing: clearMutation.isPending,

    checkout: checkoutMutation.mutateAsync,
    isCheckingOut: checkoutMutation.isPending,
    checkoutError: checkoutMutation.error,
  };
};