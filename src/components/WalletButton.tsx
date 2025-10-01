'use client';

import { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { Copy, Check, Wallet, LogOut, ChevronDown } from 'lucide-react';
import { toast } from 'react-toastify';

export default function WalletButton() {
  const { address, isConnected } = useAccount();
  const { connectors, connect } = useConnect();
  const { disconnect } = useDisconnect();
  const [copied, setCopied] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showConnectors, setShowConnectors] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration errors by only rendering after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopyAddress = async () => {
    if (address) {
      try {
        await navigator.clipboard.writeText(address);
        setCopied(true);
        toast.success('Wallet address copied!');
        setTimeout(() => setCopied(false), 2000);
      } catch {
        toast.error('Failed to copy address');
      }
    }
  };

  const handleDisconnect = () => {
    disconnect();
    setShowDropdown(false);
    toast.info('Wallet disconnected');
  };

  // Don't render until mounted to prevent hydration errors
  if (!mounted) {
    return (
      <div className="w-20 h-6 md:w-32 md:h-12 bg-gray-200 animate-pulse rounded md:rounded-xl" />
    );
  }

  if (!isConnected || !address) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowConnectors(!showConnectors)}
          className="bg-black hover:bg-gray-800 border-0 rounded px-2 py-1.5 md:px-6 md:py-3 text-white font-medium shadow-sm hover:shadow-md transition-all duration-200 text-xs md:text-sm flex items-center gap-2"
        >
          <Wallet className="w-3 h-3 md:w-4 md:h-4" />
          Connect Wallet
        </button>
        
        {showConnectors && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setShowConnectors(false)}
            />
            <div className="absolute right-0 top-full mt-2 w-64 bg-gray-900 backdrop-blur-sm border border-gray-700 rounded-xl shadow-2xl z-20 overflow-hidden">
              <div className="py-2">
                {connectors.map((connector) => (
                  <button
                    key={connector.uid}
                    onClick={() => {
                      connect({ connector });
                      setShowConnectors(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-800 transition-colors duration-150 text-left"
                  >
                    <Wallet className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-200">{connector.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`;

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        {/* Connected Wallet Display - Ultra-compact for mobile */}
        <div 
          className="flex items-center gap-1 md:gap-3 bg-black backdrop-blur-sm border border-gray-600 px-1.5 py-1 md:px-4 md:py-2.5 rounded md:rounded-xl cursor-pointer hover:bg-gray-800 transition-all duration-200 shadow-sm md:shadow-lg group"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          {/* Status Indicator - minimal on mobile */}
          <div className="flex items-center gap-0.5 md:gap-2">
            <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 bg-emerald-400 rounded-full animate-pulse" />
            <Wallet className="hidden sm:block w-3 h-3 md:w-4 md:h-4 text-white" />
          </div>
          
          {/* Wallet Address - properly truncated */}
          <span className="text-xs md:text-sm font-mono font-medium text-white tracking-tight md:tracking-wider">
            {shortAddress}
          </span>
          
          {/* Copy Button - hidden on very small screens */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleCopyAddress();
            }}
            className="hidden sm:block p-0.5 md:p-1.5 hover:bg-gray-700 rounded transition-colors duration-150"
            title="Copy wallet address"
          >
            {copied ? (
              <Check className="w-2.5 h-2.5 md:w-4 md:h-4 text-emerald-400" />
            ) : (
              <Copy className="w-2.5 h-2.5 md:w-4 md:h-4 text-gray-300 hover:text-white" />
            )}
          </button>
          
          {/* Dropdown Arrow - minimal */}
          <ChevronDown className={`w-2.5 h-2.5 md:w-4 md:h-4 text-gray-300 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {/* Dropdown Menu */}
      {showDropdown && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setShowDropdown(false)}
          />
          
          {/* Dropdown Content */}
          <div className="absolute right-0 top-full mt-2 w-72 bg-gray-900 backdrop-blur-sm border border-gray-700 rounded-xl shadow-2xl z-20 overflow-hidden">
            {/* Wallet Info */}
            <div className="px-4 py-3 border-b border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                <span className="text-xs text-emerald-300 font-semibold uppercase tracking-wide">Connected</span>
              </div>
              <div className="text-xs text-gray-400 font-mono break-all leading-relaxed">
                {address}
              </div>
            </div>
            
            {/* Actions */}
            <div className="py-2">
              <button
                onClick={handleCopyAddress}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-800 transition-colors duration-150 text-left"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-400" />
                )}
                <span className="text-sm text-gray-200">
                  {copied ? 'Address Copied!' : 'Copy Full Address'}
                </span>
              </button>
              
              <button
                onClick={handleDisconnect}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-500/10 transition-colors duration-150 text-left group"
              >
                <LogOut className="w-4 h-4 text-gray-400 group-hover:text-red-400" />
                <span className="text-sm text-gray-200 group-hover:text-red-300">
                  Disconnect Wallet
                </span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
