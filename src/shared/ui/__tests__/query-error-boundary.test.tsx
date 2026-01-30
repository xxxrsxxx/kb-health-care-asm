import { Suspense } from 'react';

import {
  QueryClient,
  QueryClientProvider,
  useSuspenseQuery,
} from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { QueryErrorBoundary } from '../query-error-boundary';

// Mock Router
const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
  usePathname: () => '/current-path',
}));

// Test Components
function ThrowError({
  shouldThrow,
  error,
}: {
  shouldThrow: boolean;
  error?: any;
}) {
  if (shouldThrow) throw error || new Error('Test Error');
  return <div>Content</div>;
}

const createTestClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

describe('QueryErrorBoundary (Shared UI)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('에러 발생 시 Fallback UI를 렌더링해야 한다', () => {
    const client = createTestClient();
    // Console error suppression (cleaning up noisy test output)
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <QueryClientProvider client={client}>
        <QueryErrorBoundary fallback={undefined}>
          <ThrowError shouldThrow={true} />
        </QueryErrorBoundary>
      </QueryClientProvider>
    );

    expect(screen.getByText('오류가 발생했습니다')).toBeInTheDocument();
    expect(screen.getByText('Test Error')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /다시 시도/i })
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  it('401 에러(Unauthorized) 발생 시 로그인 페이지로 리다이렉트해야 한다', async () => {
    const client = createTestClient();
    const unauthorizedError = { response: { status: 401 } };
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <QueryClientProvider client={client}>
        <QueryErrorBoundary fallback={undefined}>
          <ThrowError shouldThrow={true} error={unauthorizedError} />
        </QueryErrorBoundary>
      </QueryClientProvider>
    );

    await waitFor(() => {
      const returnUrl = encodeURIComponent('/current-path');
      expect(pushMock).toHaveBeenCalledWith(`/sign-in?returnUrl=${returnUrl}`);
    });

    consoleSpy.mockRestore();
  });

  it('다시 시도 버튼 클릭 시 에러 상태를 초기화해야 한다', async () => {
    const client = createTestClient();
    const user = userEvent.setup();
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    let shouldThrow = true;

    const Component = () => {
      if (shouldThrow) throw new Error('Temporary Error');
      return <div>Recovered</div>;
    };

    const { rerender } = render(
      <QueryClientProvider client={client}>
        <QueryErrorBoundary fallback={undefined}>
          <Component />
        </QueryErrorBoundary>
      </QueryClientProvider>
    );

    expect(screen.getByText('Temporary Error')).toBeInTheDocument();

    // Fix logic condition for next render
    shouldThrow = false;

    await user.click(screen.getByRole('button', { name: /다시 시도/i }));

    expect(screen.getByText('Recovered')).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});
