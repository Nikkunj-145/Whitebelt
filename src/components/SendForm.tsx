import { useState } from 'react';
import { Send, ExternalLink, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { buildPaymentXdr, submitSignedXdr, isValidStellarAddress } from '../lib/stellar';
import { signTx } from '../lib/freighter';

interface Props {
  source: string;
  onSent: () => void;
}

type Status =
  | { kind: 'idle' }
  | { kind: 'pending'; step: string }
  | { kind: 'success'; hash: string }
  | { kind: 'error'; message: string };

export function SendForm({ source, onSent }: Props) {
  const [destination, setDestination] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ kind: 'idle' });

    if (!isValidStellarAddress(destination)) {
      setStatus({ kind: 'error', message: 'Invalid destination address.' });
      return;
    }
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) {
      setStatus({ kind: 'error', message: 'Enter a valid amount greater than 0.' });
      return;
    }

    try {
      setStatus({ kind: 'pending', step: 'Building transaction…' });
      const xdr = await buildPaymentXdr({ source, destination, amount });

      setStatus({ kind: 'pending', step: 'Awaiting Freighter signature…' });
      const signed = await signTx(xdr, source);

      setStatus({ kind: 'pending', step: 'Submitting to Stellar testnet…' });
      const result = await submitSignedXdr(signed);

      setStatus({ kind: 'success', hash: result.hash });
      setDestination('');
      setAmount('');
      onSent();
    } catch (err: any) {
      const msg =
        err?.response?.data?.extras?.result_codes?.operations?.join(', ') ||
        err?.message ||
        'Transaction failed.';
      setStatus({ kind: 'error', message: msg });
    }
  };

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <Send className="w-5 h-5 text-stellar-accent" />
        <h2 className="text-lg font-bold">Send XLM</h2>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <div className="label">Destination address</div>
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value.trim())}
            placeholder="G…"
            className="input font-mono text-sm"
          />
        </div>
        <div>
          <div className="label">Amount (XLM)</div>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="1.5"
            inputMode="decimal"
            className="input"
          />
        </div>

        <button
          type="submit"
          disabled={status.kind === 'pending'}
          className="btn btn-primary w-full"
        >
          {status.kind === 'pending' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> {status.step}
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Send Payment
            </>
          )}
        </button>
      </form>

      {status.kind === 'success' && (
        <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
            <CheckCircle2 className="w-4 h-4" /> Transaction successful
          </div>
          <div className="text-xs text-white/60 mb-2">
            Hash: <span className="font-mono break-all">{status.hash}</span>
          </div>
          <a
            href={`https://stellar.expert/explorer/testnet/tx/${status.hash}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs text-stellar-accent hover:underline"
          >
            View on Stellar Expert <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      {status.kind === 'error' && (
        <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/5 p-4">
          <div className="flex items-center gap-2 text-red-400 font-semibold mb-1">
            <XCircle className="w-4 h-4" /> Transaction failed
          </div>
          <div className="text-xs text-white/70 break-words">{status.message}</div>
        </div>
      )}
    </div>
  );
}
