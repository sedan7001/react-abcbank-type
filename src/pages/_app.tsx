import {
  QueryClient,
  QueryClientProvider,
  QueryErrorResetBoundary,
  HydrationBoundary,
} from '@tanstack/react-query';
import type { AppProps } from 'next/app';
import { useState, useEffect } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorBoundaryFallback } from '../ui';
import { ToastContainer } from '../ui/ToastContainer';
import '../styles/globals.css';

function useMswInit() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function init() {
      if (process.env.NEXT_PUBLIC_MSW_ENABLED === 'true') {
        const { initMocks } = await import('../mocks');
        await initMocks();
      }
      setIsReady(true);
    }
    init();
  }, []);

  return isReady;
}

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 10,
            retry: 1,
            refetchOnWindowFocus: false,
          },
          mutations: {
            retry: false,
          },
        },
      })
  );
  const isReady = useMswInit();

  if (!isReady) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary onReset={reset} FallbackComponent={ErrorBoundaryFallback}>
            <HydrationBoundary state={pageProps.dehydratedState}>
              <Component {...pageProps} />
              <ToastContainer />
            </HydrationBoundary>
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    </QueryClientProvider>
  );
}
