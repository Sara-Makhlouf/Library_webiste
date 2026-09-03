
import { useMutation } from "@tanstack/react-query";
import { authRepository } from "../repo/authRepo";

export const useLogin = () => {
  return useMutation({
    mutationFn: authRepository.login,

    onSuccess: (data) => {
      localStorage.setItem(
        "auth_token",
        data.token
      );
    },
  });
};