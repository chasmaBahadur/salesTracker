import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";

const fetchCurrentUser = async () => {
  try {
    const response = await api.get("/auth/me");
    return response.data.user;
  } catch (error) {
    if (error?.response?.status === 401) {
      return null;
    }
    throw error;
  }
};

export const useAuth = () => {
  return useQuery({
    queryKey: ["authUser"],
    queryFn: fetchCurrentUser,
    retry: false, // Don't retry if 401 Unauthorized
    staleTime: 5 * 60 * 1000, // Cache auth status for 5 minutes
  });
};
