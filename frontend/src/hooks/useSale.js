import { useQuery } from "@tanstack/react-query";
import { getSale } from "../api/salesApi";

export function useSale(id) {
  return useQuery({
    queryKey: ["sale", id],
    queryFn: () => getSale(id),
    enabled: Boolean(id),
    retry: false,
  });
}
