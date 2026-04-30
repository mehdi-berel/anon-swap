import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          <Link 
            href="/privacy" 
            className="text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1.5 font-medium px-3 py-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="hidden sm:inline">Politique de Confidentialité</span>
            <span className="sm:hidden">Confidentialité</span>
          </Link>

          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span className="hidden sm:inline">Portefeuilles:</span>
              <span className="sm:hidden">Wallets:</span>
            </div>
            <div className="flex items-center gap-1.5">
              {/* MetaMask */}
              <div className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer" title="MetaMask">
                <svg className="w-4 h-4" viewBox="0 0 40 40" fill="none">
                  <path d="M32.958 3.958L20.833 12.708L23.042 7.5L32.958 3.958Z" fill="#E17726"/>
                  <path d="M7.042 3.958L19.083 12.792L16.958 7.5L7.042 3.958Z" fill="#E27625"/>
                  <path d="M28.208 28.125L24.958 33.125L32.292 35.208L34.458 28.292L28.208 28.125Z" fill="#E27625"/>
                  <path d="M5.542 28.292L7.708 35.208L15.042 33.125L11.792 28.125L5.542 28.292Z" fill="#E27625"/>
                </svg>
              </div>
              {/* Coinbase Wallet */}
              <div className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer" title="Coinbase Wallet">
                <svg className="w-4 h-4" viewBox="0 0 40 40" fill="#0052FF">
                  <rect width="40" height="40" rx="8" fill="#0052FF"/>
                  <path d="M20 28C24.4183 28 28 24.4183 28 20C28 15.5817 24.4183 12 20 12C15.5817 12 12 15.5817 12 20C12 24.4183 15.5817 28 20 28Z" fill="white"/>
                  <rect x="17" y="17" width="6" height="6" rx="1" fill="#0052FF"/>
                </svg>
              </div>
              {/* WalletConnect */}
              <div className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer" title="WalletConnect">
                <svg className="w-4 h-4" viewBox="0 0 40 40" fill="#3B99FC">
                  <path d="M11.5 15.5C16.194 10.806 23.806 10.806 28.5 15.5L29.167 16.167C29.389 16.389 29.389 16.75 29.167 16.972L27.361 18.778C27.25 18.889 27.083 18.889 26.972 18.778L26.056 17.861C22.889 14.694 17.111 14.694 13.944 17.861L12.972 18.833C12.861 18.944 12.694 18.944 12.583 18.833L10.778 17.028C10.556 16.806 10.556 16.444 10.778 16.222L11.5 15.5ZM31.889 19.333L33.5 20.944C33.722 21.167 33.722 21.528 33.5 21.75L26.528 28.722C26.306 28.944 25.944 28.944 25.722 28.722L20.111 23.111C20.056 23.056 19.944 23.056 19.889 23.111L14.278 28.722C14.056 28.944 13.694 28.944 13.472 28.722L6.5 21.75C6.278 21.528 6.278 21.167 6.5 20.944L8.111 19.333C8.333 19.111 8.694 19.111 8.917 19.333L14.528 24.944C14.583 25 14.694 25 14.75 24.944L20.361 19.333C20.583 19.111 20.944 19.111 21.167 19.333L26.778 24.944C26.833 25 26.944 25 27 24.944L32.611 19.333C32.833 19.111 33.194 19.111 33.417 19.333L31.889 19.333Z" fill="#3B99FC"/>
                </svg>
              </div>
              {/* Trust Wallet */}
              <div className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer" title="Trust Wallet">
                <svg className="w-4 h-4" viewBox="0 0 40 40" fill="#3375BB">
                  <path d="M20 4L6 10V18C6 26.5 11.5 34.5 20 36C28.5 34.5 34 26.5 34 18V10L20 4Z" fill="#3375BB"/>
                  <path d="M20 8L10 12V18C10 24.5 14 30.5 20 32C26 30.5 30 24.5 30 18V12L20 8Z" fill="white"/>
                </svg>
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center md:text-left">
            © {new Date().getFullYear()} AnonSwap. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
