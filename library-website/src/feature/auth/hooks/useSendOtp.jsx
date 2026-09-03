import { useMutation } from "@tanstack/react-query";
import { authRepository } from "../repo/authRepo";

export const useSendOtp = () => {
  return useMutation({
    mutationFn: authRepository.sendOtp,
  });
};