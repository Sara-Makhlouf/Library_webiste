
import { useMutation } from "@tanstack/react-query";
import { authRepository } from "../repo/authRepo";

export const useLogout= () => {
  return useMutation({
    mutationFn: authRepository.logout,

    onSuccess: (data) => {
      localStorage.setItem(
        "auth_token",
        data.token
      );
    },
  });
};