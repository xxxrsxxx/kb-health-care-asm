'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';

import { cn } from '@/shared/lib/utils';

import { Text } from './text';

interface ModalContextType {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ModalContext = React.createContext<ModalContextType | undefined>(
  undefined
);

const useModalContext = () => {
  const context = React.useContext(ModalContext);
  if (!context) {
    throw new Error('Modal compound components must be used within a Modal');
  }
  return context;
};

// 2. Root Component
interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export const Modal = ({ open, onOpenChange, children }: ModalProps) => {
  return (
    <ModalContext.Provider value={{ open, onOpenChange }}>
      {children}
    </ModalContext.Provider>
  );
};

// 3. Portal & Overlay & Content
interface ModalContentProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement>;
}

export const ModalContent = ({
  className,
  children,
  ref,
  ...props
}: ModalContentProps) => {
  const { open, onOpenChange } = useModalContext();

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  if (!open) return null;
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={() => onOpenChange(false)}
        data-testid="modal-backdrop"
      />
      {/* Content */}
      <div
        ref={ref}
        className={cn(
          'z-50 w-full max-w-md scale-100 transform bg-[var(--color-background)] p-6 opacity-100 shadow-lg transition-all duration-200 sm:rounded-lg',
          className
        )}
        role="dialog"
        aria-modal="true"
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body
  );
};

// 4. Subcomponents
export const ModalHeader = ({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
}) => (
  <div
    ref={ref}
    className={cn(
      'flex flex-col space-y-1.5 text-center sm:text-left',
      className
    )}
    {...props}
  />
);

export const ModalTitle = ({
  className,
  ref,
  ...props
}: Omit<React.HTMLAttributes<HTMLHeadingElement>, 'color'> & {
  ref?: React.Ref<HTMLHeadingElement>;
}) => (
  <Text
    as="h3"
    size="lg"
    weight="semibold"
    ref={ref}
    className={cn('leading-none tracking-tight', className)}
    {...props}
  />
);

export const ModalDescription = ({
  className,
  ref,
  ...props
}: Omit<React.HTMLAttributes<HTMLParagraphElement>, 'color'> & {
  ref?: React.Ref<HTMLParagraphElement>;
}) => (
  <Text
    as="p"
    size="sm"
    color="muted"
    ref={ref}
    className={className}
    {...props}
  />
);

export const ModalFooter = ({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
}) => (
  <div
    ref={ref}
    className={cn(
      'flex flex-col-reverse pt-4 sm:flex-row sm:justify-end sm:space-x-2',
      className
    )}
    {...props}
  />
);
