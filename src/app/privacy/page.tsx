'use client';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Your privacy is our priority. AnonSwap is designed for anonymous, secure trading.
            </p>
          </div>

          <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">
              🔒 Zero Data Collection
            </h2>
            <p className="text-emerald-800 dark:text-emerald-200">
              We do not collect, store, or track any personal information. No emails, no names, no KYC.
            </p>
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              What We Don't Collect
            </h2>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>❌ No email addresses</li>
              <li>❌ No names or personal information</li>
              <li>❌ No KYC/identity verification</li>
              <li>❌ No IP address logging</li>
              <li>❌ No user accounts or databases</li>
              <li>❌ No cookies for tracking</li>
              <li>❌ No analytics or user behavior tracking</li>
              <li>❌ No third-party advertising trackers</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
              How AnonSwap Works
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                <strong>Non-Custodial:</strong> We never hold your funds. All transactions happen directly 
                between your wallet and blockchain smart contracts.
              </p>
              <p>
                <strong>Decentralized:</strong> Swaps execute through existing DEX protocols (Uniswap, SushiSwap, etc.). 
                We're just a frontend interface.
              </p>
              <p>
                <strong>Wallet Connection:</strong> When you connect your wallet, the connection happens via 
                Reown AppKit (formerly WalletConnect), a decentralized protocol. Your wallet address is never 
                stored on our servers.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
              What's Visible On-Chain
            </h2>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4 mb-4">
              <p className="text-yellow-900 dark:text-yellow-100">
                ⚠️ <strong>Important:</strong> Blockchain transactions are public by nature. While we don't 
                collect your data, your transactions are visible on the blockchain.
              </p>
            </div>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>✅ Your wallet address (pseudonymous, not linked to your identity by us)</li>
              <li>✅ Transaction amounts and tokens swapped</li>
              <li>✅ Transaction timestamps</li>
              <li>✅ Gas fees paid</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 mt-4">
              This is inherent to blockchain technology and applies to all DEXs, not just AnonSwap.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
              Third-Party Services
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              To provide swap functionality, we integrate with:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>
                <strong>Reown AppKit:</strong> Wallet connection and swap interface. 
                See their <a href="https://reown.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline">privacy policy</a>.
              </li>
              <li>
                <strong>RPC Providers:</strong> Blockchain node providers to read/write transactions. 
                They may see your IP address and transaction data.
              </li>
              <li>
                <strong>DEX Protocols:</strong> Uniswap, SushiSwap, etc. - decentralized smart contracts 
                that execute swaps.
              </li>
            </ul>

            <h2 id="vpn" className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
              Enhanced Privacy Tips
            </h2>
            
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">
                🌐 Tor Browser (Recommended)
              </h3>
              <p className="text-emerald-800 dark:text-emerald-200 mb-3">
                <strong>Best option for anonymity.</strong> Tor Browser routes your connection through multiple 
                encrypted nodes, making it nearly impossible to trace your IP address.
              </p>
              <ul className="space-y-2 text-emerald-700 dark:text-emerald-300 mb-4">
                <li>✅ Completely free and open-source</li>
                <li>✅ Hides your IP from everyone (including us)</li>
                <li>✅ Works perfectly with AnonSwap</li>
                <li>✅ No configuration needed</li>
              </ul>
              <a
                href="https://www.torproject.org/download/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
              >
                Download Tor Browser
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">1. VPN Services</h4>
                <p className="mb-2">
                  A VPN hides your IP address from RPC providers and network observers. Recommended VPNs:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Mullvad VPN:</strong> Anonymous, no email required, accepts crypto</li>
                  <li><strong>ProtonVPN:</strong> Swiss privacy laws, free tier available</li>
                  <li><strong>IVPN:</strong> No-log policy, accepts Bitcoin</li>
                </ul>
                <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-2">
                  ⚠️ Note: VPNs are less private than Tor but easier to use for daily browsing.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">2. Tor Browser (Maximum Anonymity)</h4>
                <p>
                  For maximum anonymity, access AnonSwap through Tor Browser. Your IP will be completely hidden 
                  from all parties.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">3. Fresh Wallet Addresses</h4>
                <p>
                  Use different wallet addresses for different purposes to avoid linking transactions. 
                  Create separate wallets for different activities.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">4. Privacy Coins</h4>
                <p>
                  Consider swapping to privacy-focused cryptocurrencies (Monero, Zcash) for enhanced 
                  transaction privacy after using AnonSwap.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">5. Mixing Services</h4>
                <p>
                  Use coin mixing/tumbling services before or after swaps to break transaction trails 
                  and enhance privacy.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
              Server & Hosting
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              AnonSwap is hosted on decentralized infrastructure. We do not log:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>❌ IP addresses</li>
              <li>❌ Access logs</li>
              <li>❌ User sessions</li>
              <li>❌ Browser fingerprints</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
              Your Rights
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              Since we don't collect any personal data, there's nothing to:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>✅ Request access to (we have no data)</li>
              <li>✅ Request deletion of (we have no data)</li>
              <li>✅ Request correction of (we have no data)</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
              Changes to This Policy
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              If we ever change our privacy practices, we'll update this page. However, our core commitment 
              to zero data collection will remain unchanged.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
              Contact
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              Questions about privacy? We're committed to transparency. However, we cannot help with 
              on-chain transaction privacy - that's determined by blockchain technology itself.
            </p>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
