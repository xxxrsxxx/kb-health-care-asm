import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import {
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '../modal';

describe('Modal (Shared UI)', () => {
  it('open 상태일 때 모달 콘텐츠가 렌더링되어야 한다', () => {
    render(
      <Modal open={true} onOpenChange={vi.fn()}>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>Test Modal</ModalTitle>
          </ModalHeader>
        </ModalContent>
      </Modal>
    );

    expect(screen.getByText('Test Modal')).toBeInTheDocument();
    expect(screen.getByRole('dialog', { hidden: true })).toBeInTheDocument(); // or check specific text
  });

  it('open이 false일 때 렌더링되지 않아야 한다', () => {
    render(
      <Modal open={false} onOpenChange={vi.fn()}>
        <ModalContent>Test Content</ModalContent>
      </Modal>
    );

    expect(screen.queryByText('Test Content')).not.toBeInTheDocument();
  });

  it('백드롭 클릭 시 onOpenChange(false)가 호출되어야 한다', async () => {
    const onOpenChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Modal open={true} onOpenChange={onOpenChange}>
        <ModalContent>Content</ModalContent>
      </Modal>
    );

    const backdrop = screen.getByTestId('modal-backdrop');
    await user.click(backdrop);

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
