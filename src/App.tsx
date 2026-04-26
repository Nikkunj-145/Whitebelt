import { useCallback, useEffect, useState } from 'react';
import { Star, AlertCircle } from 'lucide-react';
import { WalletCard } from './components/WalletCard';
import { SendForm } from './components/SendForm';
import { connectWallet, getCurrentAddress } from './lib/freighter';
import { fetchXlmBalance } from './lib/stellar';

export default function App() {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshBalance = useCallback(async (addr: string) => {
    try {
      const bal = await fetchXlmBalance(addr);
      setBalance(bal);
    } catch (e: any) {
      setError(e.message || 'Failed to fetch balance');
    }
  }, []);

  // Restore session on mount if Freighter still allows
  useEffect(() => {
    (async () => {
      const addr = await getCurrentAddress();
      if (addr) {
        setAddress(addr);
        await refreshBalance(addr);
      }
    })();
  }, [refreshBalance]);

  const handleConnect = async () => {
    setError(null);
    setConnecting(true);
    try {
      const addr = await connectWallet();
      setAddress(addr);
      await refreshBalance(addr);
    } catch (e: any) {
      setError(e.message || 'Failed to connect wallet');
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setAddress(null);
    setBalance(null);
    setError(null);
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-stellar-accent/10 flex items-center justify-center">
              <Star className="w-5 h-5 text-stellar-accent" fill="currentColor" />
            </div>
            <div>
              <div className="font-bold tracking-tight">Stellar White Belt</div>
              <div className="text-xs text-white/50">Pay XLM on Testnet</div>
            </div>
          </div>
          <div className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70">
            Network: <span className="text-stellar-accent font-semibold">Testnet</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm">
            <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
            <div className="text-red-200">{error}</div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <WalletCard
            address={address}
            balance={balance}
            onConnect={handleConnect}
            onDisconnect={handleDisconnect}
            loading={connecting}
          />
          {address && <SendForm source={address} onSent={() => refreshBalance(address)} />}
        </div>

        <footer className="mt-12 text-center text-xs text-white/40">
          Built with Stellar SDK · Freighter Wallet · Vite + React
        </footer>
      </main>
    </div>
  );
}
