
import { useMutation } from "@tanstack/react-query";
import { profileRepo } from "../repo/profileRepo";

export const useEdit= () => {
  return useMutation({
    mutationFn: profileRepo.editprofile,

    onSuccess: (data) => {
      localStorage.setItem(
        "auth_token",
        data.token
      );
    },
  });
};