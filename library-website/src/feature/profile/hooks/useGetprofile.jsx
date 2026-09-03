
import { useMutation } from "@tanstack/react-query";
import { profileRepo } from "../repo/profileRepo";

export const useGetprofile = () => {
  return useMutation({
    mutationFn: profileRepo.getprofile,

    onSuccess: (data) => {
      localStorage.setItem(
        "auth_token",
        data.token
      );
    },
  });
};