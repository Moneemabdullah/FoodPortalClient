import { reviewService } from "@/services";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useReviews() {
  return useQuery({
    queryKey: ["reviews"],
    queryFn: () => reviewService.getAll(),
  });
}

export function useReview(id: string) {
  return useQuery({
    queryKey: ["review", id],
    queryFn: () => reviewService.getById(id),
    enabled: !!id,
  });
}

export function useMealReviews(mealId: string) {
  return useQuery({
    queryKey: ["meal-reviews", mealId],
    queryFn: () => reviewService.getByMeal(mealId),
    enabled: !!mealId,
  });
}

export function useCreateReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { mealId: string; rating: number; comment?: string }) =>
      reviewService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}

export function useUpdateReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { rating?: number; comment?: string } }) => reviewService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}

export function useDeleteReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => reviewService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}
