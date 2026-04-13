import { NextRequest, NextResponse } from 'next/server';
import { createPublicClient, http } from 'viem';
import { mainnet } from 'viem/chains';

const publicClient = createPublicClient({
  chain: mainnet,
  transport: http(),
});

const ERC20_ABI = [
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
] as const;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const token = searchParams.get('token');
  const owner = searchParams.get('owner');
  const spender = searchParams.get('spender');

  if (!token || !owner || !spender) {
    return NextResponse.json(
      { error: 'Token, owner, and spender addresses are required' },
      { status: 400 }
    );
  }

  try {
    const allowance = await publicClient.readContract({
      address: token as `0x${string}`,
      abi: ERC20_ABI,
      functionName: 'allowance',
      args: [owner as `0x${string}`, spender as `0x${string}`],
    });

    return NextResponse.json({ allowance: allowance.toString() }, {
      headers: {
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    console.error('[Token Allowance API] Error:', error);
    return NextResponse.json(
      { allowance: '0' },
      { status: 200 }
    );
  }
}
