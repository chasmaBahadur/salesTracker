import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteSale } from "../api/salesApi";

export function useDeleteSale() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSale,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sales"] });
    },
  });
}
