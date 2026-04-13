import { cookieStorage, createStorage } from 'wagmi';
import { mainnet, arbitrum, polygon, base, optimism, bsc, avalanche } from 'wagmi/chains';
import { http } from 'viem';
import type { Chain } from 'viem';

export const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '';

if (!projectId) {
  console.warn('NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set');
}

export const chains: [Chain, ...Chain[]] = [mainnet, arbitrum, polygon, base, optimism, bsc, avalanche];

export const metadata = {
  name: 'AnonSwap',
  description: 'DEX décentralisé et anonyme - Échangez des cryptomonnaies sans KYC',
  url: 'https://anonswap.com',
  icons: ['https://anonswap.com/icon.png'],
};

export const wagmiConfig = {
  chains,
  transports: {
    [mainnet.id]: http(),
    [arbitrum.id]: http(),
    [polygon.id]: http(),
    [base.id]: http(),
    [optimism.id]: http(),
    [bsc.id]: http(),
    [avalanche.id]: http(),
  },
  ssr: true,
  storage: createStorage({
    storage: cookieStorage,
  }),
};
