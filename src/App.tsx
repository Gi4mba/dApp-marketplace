import AppRouter from '../src/router/index.tsx'
import { WagmiProvider } from 'wagmi'
import { config } from './lib/wagmi.ts'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <AppRouter />
      </WagmiProvider>
    </QueryClientProvider>
  );
}