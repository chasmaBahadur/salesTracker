import { useQuery } from "@tanstack/react-query";
import { getSales } from "../api/salesApi";

export function useSales(search = "") {
  return useQuery({
    queryKey: ["sales", search],
    queryFn: () => getSales(search),
  });
}
