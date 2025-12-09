import { getQuote } from "@/actions/getQuote";
import { useQuery } from "@tanstack/react-query";
import { Token } from "@uniswap/sdk-core";
import { SwapExactInSingle } from "@uniswap/v4-sdk";

export const useGetQuote = (
  CurrentConfig: SwapExactInSingle | null,
  tokenOut: Token | null
) => {
  return useQuery({
    queryKey: ["query", tokenOut],
    queryFn: () => getQuote(CurrentConfig!, tokenOut!),
    enabled: !!CurrentConfig && !!tokenOut,
    gcTime: 1000 * 20,
    staleTime: 1000 * 30,
  });
};
