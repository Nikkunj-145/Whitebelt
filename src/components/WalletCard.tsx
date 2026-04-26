import { Copy, LogOut, Wallet } from 'lucide-react';
import { shortAddr } from '../lib/stellar';

interface Props {
  address: string | null;
  balance: string | null;
  onConnect: () => void;
  onDisconnect: () => void;
  loading: boolean;
}

export function WalletCard({ address, balance, onConnect, onDisconnect, loading }: Props) {
  const copy = () => {
    if (address) navigator.clipboard.writeText(address);
  };

  if (!address) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-stellar-accent/10 flex items-center justify-center mb-4">
          <Wallet className="w-7 h-7 text-stellar-accent" />
        </div>
        <h2 className="text-xl font-bold mb-2">Connect Freighter</h2>
        <p className="text-white/60 text-sm mb-6 max-w-sm mx-auto">
          Connect your Stellar testnet wallet to view balance and send XLM.
        </p>
        <button onClick={onConnect} disabled={loading} className="btn btn-primary">
          <Wallet className="w-4 h-4" />
          {loading ? 'Connecting…' : 'Connect Wallet'}
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Connected</div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm">{shortAddr(address)}</span>
            <button
              onClick={copy}
              className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
              title="Copy address"
            >
              <Copy className="w-3.5 h-3.5 text-white/60" />
            </button>
          </div>
        </div>
        <button onClick={onDisconnect} className="btn btn-ghost text-sm" title="Disconnect">
          <LogOut className="w-4 h-4" />
          Disconnect
        </button>
      </div>

      <div className="rounded-xl bg-black/30 border border-white/5 p-5">
        <div className="text-xs text-white/50 uppercase tracking-wider mb-1">XLM Balance</div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold tabular-nums">
            {balance === null ? '—' : Number(balance).toFixed(4)}
          </span>
          <span className="text-white/40 text-sm">XLM</span>
        </div>
        {balance === '0' && (
          <a
            href={`https://friendbot.stellar.org/?addr=${address}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-3 text-xs text-stellar-accent hover:underline"
          >
            Fund this account via Friendbot →
          </a>
        )}
      </div>
    </div>
  );
}
