import { useBalance } from "wagmi";
import { formatUnits } from "viem";

export function useFormattedBalance(address: `0x${string}` | undefined, isConnected: boolean, decimalsToShow = 4) {
    const { data: balanceData, isLoading: isBalanceLoading, isError: isBalanceError } = useBalance({
        address: isConnected ? address : undefined,
        query: { enabled: !!address }
    });

    const formatted = balanceData
        ? parseFloat(formatUnits(balanceData.value, balanceData.decimals)).toFixed(decimalsToShow)
        : "0";

    return {
        balance: formatted,
        symbol: balanceData?.symbol,
        isBalanceLoading,
        isBalanceError,
        raw: balanceData?.value,
        decimals: balanceData?.decimals
    };
}