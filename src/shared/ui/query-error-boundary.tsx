'use client';

import { useEffect, useRef } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { usePathname, useRouter } from 'next/navigation';

import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { AlertCircle, RefreshCcw } from 'lucide-react';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

interface QueryErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{
    resetErrorBoundary: () => void;
    error: any;
  }>;
}

export function QueryErrorBoundary({
  children,
  fallback,
}: QueryErrorBoundaryProps) {
  const { reset } = useQueryErrorResetBoundary();
  const Fallback = fallback || DefaultErrorFallback;

  return (
    <ErrorBoundary onReset={reset} FallbackComponent={Fallback}>
      {children}
    </ErrorBoundary>
  );
}

function DefaultErrorFallback({
  resetErrorBoundary,
  error,
}: {
  resetErrorBoundary: () => void;
  error: any;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const status = error?.response?.status;
  // Use a ref to prevent repeated redirects
  const isRedirecting = useRef(false);

  useEffect(() => {
    if (status === 401 && !isRedirecting.current) {
      isRedirecting.current = true;
      const returnUrl = encodeURIComponent(pathname || '/');
      router.push(`/sign-in?returnUrl=${returnUrl}`);
    }
  }, [status, pathname, router]);

  if (status === 401) {
    return <></>;
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border border-red-200 bg-red-50 p-6 text-center">
      <div className="rounded-full bg-red-100 p-3">
        <AlertCircle className="h-6 w-6 text-red-600" />
      </div>
      <div className="space-y-1">
        <Text as="h3" weight="semibold" className="text-red-900">
          오류가 발생했습니다
        </Text>
        <Text
          as="p"
          size="sm"
          className="mx-auto max-w-xs break-keep text-red-600"
        >
          {error?.message || '데이터를 불러오는 중 문제가 발생했습니다.'}
        </Text>
      </div>
      <Button
        onClick={resetErrorBoundary}
        variant="outline"
        size="sm"
        className="border-red-200 bg-white text-red-700 hover:bg-red-50 hover:text-red-800"
      >
        <RefreshCcw className="mr-2 h-4 w-4" />
        다시 시도
      </Button>
    </div>
  );
}
