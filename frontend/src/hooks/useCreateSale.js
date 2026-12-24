import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSale } from "../api/salesApi";

export function useCreateSale() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData) =>
      createSale({
        ...formData,
        date: new Date(),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sales"] });
    },
  });
}
