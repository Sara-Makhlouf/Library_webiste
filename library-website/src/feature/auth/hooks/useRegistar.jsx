
import { useMutation } from "@tanstack/react-query";
import { authRepository } from "../repo/authRepo";

export const useRegister = () => {
  return useMutation({
    mutationFn: authRepository.register,

    onSuccess: (data) => {
      localStorage.setItem(
        "auth_token",
        data.token
      );
    },
  });
};