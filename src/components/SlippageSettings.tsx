'use client';

import { useState } from 'react';

interface SlippageSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  slippage: number;
  onSlippageChange: (value: number) => void;
}

export default function SlippageSettings({ isOpen, onClose, slippage, onSlippageChange }: SlippageSettingsProps) {
  const [customSlippage, setCustomSlippage] = useState('');
  const presetValues = [0.1, 0.5, 1.0];

  const handlePresetClick = (value: number) => {
    onSlippageChange(value);
    setCustomSlippage('');
  };

  const handleCustomChange = (value: string) => {
    setCustomSlippage(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 50) {
      onSlippageChange(numValue);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl z-50 border border-gray-200 dark:border-gray-800 mx-4">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Paramètres
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-gray-900 dark:text-white">
                  Tolérance de glissement
                </label>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {slippage}%
                </span>
              </div>
              
              <div className="flex gap-2 mb-3">
                {presetValues.map((value) => (
                  <button
                    key={value}
                    onClick={() => handlePresetClick(value)}
                    className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      slippage === value && !customSlippage
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {value}%
                  </button>
                ))}
              </div>

              <div className="relative">
                <input
                  type="number"
                  placeholder="Personnalisé"
                  value={customSlippage}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  min="0"
                  max="50"
                  step="0.1"
                  className="w-full px-4 py-2 pr-8 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                  %
                </span>
              </div>

              {slippage < 0.5 && (
                <p className="mt-2 text-xs text-yellow-600 dark:text-yellow-400">
                  ⚠️ Votre transaction peut échouer
                </p>
              )}
              {slippage > 5 && (
                <p className="mt-2 text-xs text-red-600 dark:text-red-400">
                  ⚠️ Votre transaction peut être frontrun
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Délai de transaction
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  30 minutes
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Votre transaction sera annulée si elle n'est pas confirmée dans ce délai
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
