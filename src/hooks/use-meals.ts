import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mealService } from "@/services";
import { Meal, CreateMealInput, UpdateMealInput } from "@/types";

export function useMeals(filters?: Parameters<typeof mealService.getAll>[0]) {
  return useQuery({
    queryKey: ["meals", filters],
    queryFn: () => mealService.getAll(filters),
  });
}

export function useMeal(id: string) {
  return useQuery({
    queryKey: ["meal", id],
    queryFn: () => mealService.getById(id),
    enabled: !!id,
  });
}

export function useCreateMeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateMealInput) => mealService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
  });
}

export function useUpdateMeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateMealInput) => mealService.update(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
  });
}

export function useDeleteMeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => mealService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
  });
}
