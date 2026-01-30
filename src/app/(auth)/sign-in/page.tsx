import { LoginForm } from '@/features/auth/login-form';

import { Text } from '@/shared/ui/text';

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-background)] p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-2 text-center">
          <Text as="h1" size="2xl" weight="bold" className="text-3xl">
            로그인
          </Text>
          <Text as="p" color="muted">
            계정에 로그인하세요.
          </Text>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
