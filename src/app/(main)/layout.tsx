import { GNB } from '@/widgets/gnb/ui/gnb';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <GNB />
      <main className="container mx-auto max-w-4xl flex-1 px-4 py-8">
        {children}
      </main>
    </div>
  );
}
