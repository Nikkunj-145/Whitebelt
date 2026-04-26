import {
  isConnected,
  isAllowed,
  setAllowed,
  requestAccess,
  getAddress,
  getNetwork,
  signTransaction,
} from '@stellar/freighter-api';
import { NETWORK_PASSPHRASE } from './stellar';

export async function ensureFreighter(): Promise<void> {
  const res = await isConnected();
  if (!res.isConnected) {
    throw new Error(
      'Freighter wallet not detected. Install from https://www.freighter.app',
    );
  }
}

export async function connectWallet(): Promise<string> {
  await ensureFreighter();

  const allowed = await isAllowed();
  if (!allowed.isAllowed) {
    await setAllowed();
  }

  const access = await requestAccess();
  if (access.error) throw new Error(access.error);

  const net = await getNetwork();
  if (net.networkPassphrase !== NETWORK_PASSPHRASE) {
    throw new Error(
      `Wrong network. Switch Freighter to TESTNET (current: ${net.network}).`,
    );
  }

  return access.address;
}

export async function getCurrentAddress(): Promise<string | null> {
  try {
    const res = await getAddress();
    if (res.error || !res.address) return null;
    return res.address;
  } catch {
    return null;
  }
}

export async function signTx(xdr: string, address: string): Promise<string> {
  const res = await signTransaction(xdr, {
    networkPassphrase: NETWORK_PASSPHRASE,
    address,
  });
  if (res.error) throw new Error(res.error);
  return res.signedTxXdr;
}
