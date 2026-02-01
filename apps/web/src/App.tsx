import { Suspense, useTransition, useDeferredValue, lazy } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { ErrorBoundary } from 'react-error-boundary';

// Concurrent features - Code splitting with Suspense
const Dashboard = lazy(() => import('./pages/Dashboard'));
const AIAnalytics = lazy(() => import('./pages/AIAnalytics'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      suspense: true,
    },
  },
});

// Modern Error Boundary with Fallback
function ErrorFallback({ error }: { error: Error }) {
  return (
    <div className="p-4 bg-red-50 dark:bg-red-900 rounded-lg">
      <h2 className="text-red-600 dark:text-red-200">Something went wrong:</h2>
      <pre className="text-sm">{error.message}</pre>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <BrowserRouter>
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/ai-analytics" element={<AIAnalytics />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}