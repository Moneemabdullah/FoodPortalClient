import { providerService } from "@/services";
import { CreateProviderProfileInput, ProviderProfile } from "@/types";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useProviders() {
  return useQuery({
    queryKey: ["providers"],
    queryFn: () => providerService.getAll(),
  });
}

export function useProvider(id: string) {
  return useQuery({
    queryKey: ["provider", id],
    queryFn: () => providerService.getById(id),
    enabled: !!id,
  });
}

export function useCreateProvider() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateProviderProfileInput) => providerService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["providers"] });
    },
  });
}

export function useUpdateProvider() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ProviderProfile> }) => providerService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["providers"] });
    },
  });
}

export function useRateProvider() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ providerId, rating }: { providerId: string; rating: number }) =>
      providerService.rate(providerId, rating),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["providers"] });
    },
  });
}
