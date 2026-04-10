'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useAppKit } from '@reown/appkit/react';

export default function SwapCard() {
  const [mounted, setMounted] = useState(false);
  const { isConnected } = useAccount();
  const { open } = useAppKit();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOpenSwap = () => {
    open({ view: 'Swap' }); // Opens AppKit swap interface
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden p-8">
        <div className="text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Échanger des Tokens
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Échangez des tokens sur plusieurs blockchains avec les meilleurs taux
            </p>
          </div>

          {!mounted || !isConnected ? (
            <button 
              onClick={() => open()}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold text-lg hover:from-emerald-600 hover:to-green-700 transition-all shadow-lg shadow-emerald-500/25"
            >
              Connecter le wallet
            </button>
          ) : (
            <button 
              onClick={handleOpenSwap}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold text-lg hover:from-emerald-600 hover:to-green-700 transition-all shadow-lg shadow-emerald-500/25"
            >
              Ouvrir Swap
            </button>
          )}

          <div className="pt-4 border-t border-gray-200 dark:border-gray-800 space-y-4">
            <div className="flex items-center justify-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="font-medium">100% Anonyme • Sans KYC</span>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">300+</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Tokens</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">7+</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Chaînes</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">Meilleurs</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Taux</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
