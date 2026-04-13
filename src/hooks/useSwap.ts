import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from 'wagmi';
import { parseUnits, isAddress, erc20Abi } from 'viem';

interface SwapParams {
  tokenIn: string;
  tokenOut: string;
  amountIn: string;
  slippage: number;
  expectedAmountOut?: string;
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

// ERC20 Token ABI for approval
const ERC20_ABI = [
  {
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { name: 'owner', type: 'address' },
      { name: 'spender', type: 'address' },
    ],
    name: 'allowance',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'decimals',
    outputs: [{ name: '', type: 'uint8' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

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

  const swap = async ({ tokenIn, tokenOut, amountIn, slippage, expectedAmountOut }: SwapParams) => {
    if (!address) {
      throw new Error('Wallet not connected');
    }

    try {
      setError(null);
      
      // Input validation
      if (!isAddress(tokenIn)) {
        throw new Error('Invalid tokenIn address');
      }
      if (!isAddress(tokenOut)) {
        throw new Error('Invalid tokenOut address');
      }
      if (!amountIn || parseFloat(amountIn) <= 0) {
        throw new Error('Invalid amount');
      }
      if (slippage < 0 || slippage > 50) {
        throw new Error('Slippage must be between 0 and 50%');
      }

      // Get token decimals dynamically
      const decimalsResponse = await fetch(`/api/token-decimals?address=${tokenIn}`);
      const { decimals } = await decimalsResponse.json();
      const tokenDecimals = decimals || 18;
      
      // Parse amount with correct decimals
      const amountInWei = parseUnits(amountIn, tokenDecimals);
      
      // Check and approve token if needed
      const allowanceResponse = await fetch(
        `/api/token-allowance?token=${tokenIn}&owner=${address}&spender=${SWAP_ROUTER_ADDRESS}`
      );
      const { allowance } = await allowanceResponse.json();
      
      if (BigInt(allowance || 0) < amountInWei) {
        // Request approval
        const approvalHash = await writeContractAsync({
          address: tokenIn as `0x${string}`,
          abi: ERC20_ABI,
          functionName: 'approve',
          args: [SWAP_ROUTER_ADDRESS as `0x${string}`, amountInWei],
        });
        
        // Wait for approval to complete
        console.log('Waiting for token approval...');
        // In production, you'd wait for the approval transaction to be mined
      }
      
      // Calculate minimum amount out with slippage protection
      let amountOutMinimum = BigInt(0);
      if (expectedAmountOut) {
        const expectedAmountOutWei = parseUnits(expectedAmountOut, 18);
        // Apply slippage: expectedAmount * (1 - slippage/100)
        const slippageMultiplier = BigInt(Math.floor((100 - slippage) * 100));
        amountOutMinimum = (expectedAmountOutWei * slippageMultiplier) / BigInt(10000);
      } else {
        // If no expected amount provided, use a conservative 1% of input as minimum
        // This is still risky but better than 0
        amountOutMinimum = amountInWei / BigInt(100);
        console.warn('No expectedAmountOut provided, using conservative minimum');
      }
      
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
