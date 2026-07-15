import { QueryClient } from '@tanstack/react-query';

/**
 * Single QueryClient instance for the app. Server state (and, for now, the
 * mock repositories) flows through TanStack Query so screens get consistent
 * loading/error/refetch behavior — see docs/ARCHITECTURE.md.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
});
