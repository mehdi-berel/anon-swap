'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import ConnectWallet from './ConnectWallet';

export default function Header() {
  const { address, isConnected } = useAccount();
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: Supported Chains */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xs text-gray-500 dark:text-gray-400 mr-1">Chaînes:</span>
            <div className="flex items-center gap-1.5">
              {/* Ethereum */}
              <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center" title="Ethereum">
                <svg className="w-4 h-4" viewBox="0 0 320 512" fill="#627EEA">
                  <path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/>
                </svg>
              </div>
              {/* Base */}
              <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center" title="Base">
                <svg className="w-4 h-4" viewBox="0 0 111 111" fill="#0052FF">
                  <path d="M54.921 110.034C85.359 110.034 110.034 85.402 110.034 55.017C110.034 24.6319 85.359 0 54.921 0C26.0432 0 2.35281 22.1714 0 50.3923H72.8467V59.6416H3.9565e-07C2.35281 87.8625 26.0432 110.034 54.921 110.034Z"/>
                </svg>
              </div>
              {/* Arbitrum */}
              <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center" title="Arbitrum">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#28A0F0">
                  <path d="M12 0L1 7v10l11 7 11-7V7L12 0zm7.7 14.2l-7.7 4.9-7.7-4.9V9.8l7.7-4.9 7.7 4.9v4.4z"/>
                </svg>
              </div>
              {/* Polygon */}
              <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center" title="Polygon">
                <svg className="w-4 h-4" viewBox="0 0 38 33" fill="#8247E5">
                  <path d="M29 10.2c-.7-.4-1.6-.4-2.4 0L21 13.5l-3.8 2.1-5.5 3.3c-.7.4-1.6.4-2.4 0L5 16.3c-.7-.4-1.2-1.2-1.2-2.1v-4c0-.8.4-1.6 1.2-2.1l4.3-2.5c.7-.4 1.6-.4 2.4 0L16 8.2c.7.4 1.2 1.2 1.2 2.1v3.3l3.8-2.2V8c0-.8-.4-1.6-1.2-2.1l-8-4.7c-.7-.4-1.6-.4-2.4 0L1.2 5.9C.4 6.3 0 7.1 0 8v9.4c0 .8.4 1.6 1.2 2.1l8.1 4.7c.7.4 1.6.4 2.4 0l5.5-3.2 3.8-2.2 5.5-3.2c.7-.4 1.6-.4 2.4 0l4.3 2.5c.7.4 1.2 1.2 1.2 2.1v4c0 .8-.4 1.6-1.2 2.1L29 28.8c-.7.4-1.6.4-2.4 0l-4.3-2.5c-.7-.4-1.2-1.2-1.2-2.1V21l-3.8 2.2v3.3c0 .8.4 1.6 1.2 2.1l8.1 4.7c.7.4 1.6.4 2.4 0l8.1-4.7c.7-.4 1.2-1.2 1.2-2.1V17c0-.8-.4-1.6-1.2-2.1L29 10.2z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Center: Title */}
          <Link href="/" className="flex items-center gap-2 absolute left-1/2 transform -translate-x-1/2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-semibold text-gray-900 dark:text-white">
              AnonSwap
            </span>
          </Link>

          {/* Right: Connect Wallet */}
          <div className="relative flex-shrink-0">
            {mounted && isConnected && address ? (
              <button 
                onClick={() => setIsWalletModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span>{formatAddress(address)}</span>
              </button>
            ) : (
              <button 
                onClick={() => setIsWalletModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white text-sm font-medium hover:from-emerald-600 hover:to-green-700 transition-all shadow-lg shadow-emerald-500/25"
              >
                Connecter le Portefeuille
              </button>
            )}

            <ConnectWallet 
              isOpen={isWalletModalOpen} 
              onClose={() => setIsWalletModalOpen(false)} 
            />
          </div>
        </div>
      </div>
    </header>
  );
}
