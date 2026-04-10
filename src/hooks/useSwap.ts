import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';

interface SwapParams {
  tokenIn: string;
  tokenOut: string;
  amountIn: string;
  slippage: number;
}

interface SwapResult {
  swap: (params: SwapParams) => Promise<void>;
  isLoading: boolean;
  isSuccess: boolean;
  error: Error | null;
  txHash: string | null;
}

// Uniswap V3 SwapRouter address on Ethereum mainnet
const SWAP_ROUTER_ADDRESS = '0xE592427A0AEce92De3Edee1F18E0157C05861564';

// Simplified Uniswap V3 Router ABI for exactInputSingle
const SWAP_ROUTER_ABI = [
  {
    inputs: [
      {
        components: [
          { internalType: 'address', name: 'tokenIn', type: 'address' },
          { internalType: 'address', name: 'tokenOut', type: 'address' },
          { internalType: 'uint24', name: 'fee', type: 'uint24' },
          { internalType: 'address', name: 'recipient', type: 'address' },
          { internalType: 'uint256', name: 'deadline', type: 'uint256' },
          { internalType: 'uint256', name: 'amountIn', type: 'uint256' },
          { internalType: 'uint256', name: 'amountOutMinimum', type: 'uint256' },
          { internalType: 'uint160', name: 'sqrtPriceLimitX96', type: 'uint160' },
        ],
        internalType: 'struct ISwapRouter.ExactInputSingleParams',
        name: 'params',
        type: 'tuple',
      },
    ],
    name: 'exactInputSingle',
    outputs: [{ internalType: 'uint256', name: 'amountOut', type: 'uint256' }],
    stateMutability: 'payable',
    type: 'function',
  },
] as const;

export function useSwap(): SwapResult {
  const { address } = useAccount();
  const [error, setError] = useState<Error | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  const { writeContractAsync, isPending: isWritePending } = useWriteContract();
  const { isLoading: isTxPending, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash as `0x${string}` | undefined,
  });

  const swap = async ({ tokenIn, tokenOut, amountIn, slippage }: SwapParams) => {
    if (!address) {
      throw new Error('Wallet not connected');
    }

    try {
      setError(null);
      
      // Parse amount to wei (assuming 18 decimals)
      const amountInWei = parseUnits(amountIn, 18);
      
      // Calculate minimum amount out with slippage
      // This is simplified - in production, you'd get this from a quote
      const amountOutMinimum = BigInt(0); // Should be calculated from quote with slippage
      
      // Deadline: 20 minutes from now
      const deadline = BigInt(Math.floor(Date.now() / 1000) + 1200);
      
      // Fee tier: 0.3% (3000)
      const fee = 3000;

      const hash = await writeContractAsync({
        address: SWAP_ROUTER_ADDRESS,
        abi: SWAP_ROUTER_ABI,
        functionName: 'exactInputSingle',
        args: [
          {
            tokenIn: tokenIn as `0x${string}`,
            tokenOut: tokenOut as `0x${string}`,
            fee,
            recipient: address,
            deadline,
            amountIn: amountInWei,
            amountOutMinimum,
            sqrtPriceLimitX96: BigInt(0),
          },
        ],
      });

      setTxHash(hash);
    } catch (err) {
      const error = err as Error;
      setError(error);
      throw error;
    }
  };

  return {
    swap,
    isLoading: isWritePending || isTxPending,
    isSuccess,
    error,
    txHash,
  };
}
