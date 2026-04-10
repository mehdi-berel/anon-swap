'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PrivacyBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [isTorBrowser, setIsTorBrowser] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if user dismissed the banner
    const isDismissed = localStorage.getItem('privacyBannerDismissed');
    if (isDismissed) {
      setDismissed(true);
      return;
    }

    // Detect Tor Browser
    const checkTorBrowser = () => {
      // Tor Browser detection methods
      const isTor = 
        // Check for Tor Browser user agent
        navigator.userAgent.includes('Tor Browser') ||
        // Check for specific Tor Browser properties
        (window as any).__firefox__ !== undefined ||
        // Check if using .onion domain
        window.location.hostname.endsWith('.onion');
      
      setIsTorBrowser(isTor);
      setIsVisible(true);
    };

    checkTorBrowser();
  }, []);

  const handleDismiss = () => {
    localStorage.setItem('privacyBannerDismissed', 'true');
    setDismissed(true);
  };

  if (dismissed || !isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md">
      {isTorBrowser ? (
        // Tor Browser Detected - Positive Message
        <div className="bg-emerald-50 dark:bg-emerald-900/30 border-2 border-emerald-500 rounded-2xl p-4 shadow-xl">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-100 mb-1">
                🎯 Navigateur Tor Détecté
              </h3>
              <p className="text-xs text-emerald-800 dark:text-emerald-200 mb-2">
                Excellent ! Vous utilisez le navigateur Tor pour un anonymat maximal. Votre IP est masquée.
              </p>
              <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
                <span className="flex items-center gap-1">
                  ✅ IP Masquée
                </span>
                <span className="flex items-center gap-1">
                  ✅ Aucun Suivi
                </span>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="flex-shrink-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        // Regular Browser - Privacy Recommendation
        <div className="bg-yellow-50 dark:bg-yellow-900/30 border-2 border-yellow-500 rounded-2xl p-4 shadow-xl">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-yellow-900 dark:text-yellow-100 mb-1">
                🔒 Améliorez Votre Confidentialité
              </h3>
              <p className="text-xs text-yellow-800 dark:text-yellow-200 mb-3">
                Votre adresse IP peut être visible. Pour un anonymat maximal :
              </p>
              <div className="space-y-2 mb-3">
                <a
                  href="https://www.torproject.org/download/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-yellow-900 dark:text-yellow-100 hover:underline"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Utiliser le Navigateur Tor (Recommandé)
                </a>
                <Link
                  href="/privacy#vpn"
                  className="flex items-center gap-2 text-xs text-yellow-900 dark:text-yellow-100 hover:underline"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  En savoir plus sur les options VPN
                </Link>
              </div>
              <p className="text-xs text-yellow-700 dark:text-yellow-300 italic">
                AnonSwap fonctionne parfaitement avec le navigateur Tor
              </p>
            </div>
            <button
              onClick={handleDismiss}
              className="flex-shrink-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
