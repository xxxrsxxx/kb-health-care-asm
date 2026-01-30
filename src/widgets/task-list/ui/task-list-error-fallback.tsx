'use client';

import { useEffect, useState } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { RefreshCcw } from 'lucide-react';

import { Button } from '@/shared/ui/button';
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '@/shared/ui/modal';
import { Text } from '@/shared/ui/text';

interface TaskListErrorFallbackProps {
  resetErrorBoundary: () => void;
  error: any;
}

export function TaskListErrorFallback({
  resetErrorBoundary,
  error,
}: TaskListErrorFallbackProps) {
  const router = useRouter();
  const pathname = usePathname();
  const status = error?.response?.status;
  const [is400ModalOpen, setIs400ModalOpen] = useState(true);

  useEffect(() => {
    if (status === 401) {
      const returnUrl = encodeURIComponent(pathname || '/task');
      router.push(`/sign-in?returnUrl=${returnUrl}`);
    }
  }, [status, router, pathname]);

  // Handle 400 Bad Request
  if (status === 400) {
    return (
      <Modal open={is400ModalOpen} onOpenChange={setIs400ModalOpen}>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>오류 발생</ModalTitle>
            <ModalDescription>
              {error?.response?.data?.errorMessage ||
                error.message ||
                '요청을 처리할 수 없습니다.'}
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button
              className="w-full"
              onClick={() => {
                setIs400ModalOpen(false);
                resetErrorBoundary(); // Retry/Reload
              }}
            >
              목록으로 돌아가기 (새로고침)
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  if (status === 401) {
    return <></>; // Or <Loading />
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-10">
      <Text size="lg" weight="semibold" className="text-red-600">
        알 수 없는 오류가 발생했습니다.
      </Text>
      <Button onClick={resetErrorBoundary} variant="outline">
        <RefreshCcw className="mr-2 h-4 w-4" />
        다시 시도
      </Button>
    </div>
  );
}
