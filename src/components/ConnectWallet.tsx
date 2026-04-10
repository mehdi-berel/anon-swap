'use client';

import { useAppKit } from '@reown/appkit/react';
import { useAccount, useDisconnect } from 'wagmi';
import { useEffect } from 'react';

interface ConnectWalletProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConnectWallet({ isOpen, onClose }: ConnectWalletProps) {
  const { open } = useAppKit();
  const { isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  useEffect(() => {
    if (isOpen) {
      open();
      onClose();
    }
  }, [isOpen, open, onClose]);

  if (!isOpen) return null;

  return null;
}
