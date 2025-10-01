import { http, createConfig } from 'wagmi'
import { mainnet, bsc } from 'wagmi/chains'
import { metaMask, walletConnect, coinbaseWallet, injected } from 'wagmi/connectors'

// Get project ID from environment variables
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || ''

export const config = createConfig({
  chains: [mainnet, bsc],
  connectors: [
    metaMask(),
    walletConnect({
      projectId,
    }),
    coinbaseWallet({
      appName: 'VOLUME-X',
      appLogoUrl: '/favicon.ico',
    }),
    injected(),
  ],
  transports: {
    [mainnet.id]: http(
      process.env.NEXT_PUBLIC_ETHEREUM_RPC_URL || 'https://eth-mainnet.g.alchemy.com/v2/demo'
    ),
    [bsc.id]: http(
      process.env.NEXT_PUBLIC_BSC_RPC_URL || 'https://bsc-dataseed.binance.org/'
    ),
  },
})

declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}