import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSale } from "../api/salesApi";

export function useUpdateSale(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData) => updateSale(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sales"] });
      queryClient.invalidateQueries({ queryKey: ["sale", id] });
    },
  });
}
