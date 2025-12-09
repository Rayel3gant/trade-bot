import { getSepoliaTransactions } from "@/actions/getSepoliaTransactions";
import { useQuery } from "@tanstack/react-query";
export const useSepoliaTransactions = (enabled: boolean) => {
  return useQuery({
    queryKey: ["sepoliaTransactions"],
    queryFn: getSepoliaTransactions,
    staleTime: 11000,
    enabled,
    refetchInterval: enabled ? 12000 : false,
    gcTime: 15000,
    refetchIntervalInBackground: false,
  });
};
