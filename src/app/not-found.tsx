import { NavLink } from '@/shared/ui/nav-link';
import { Text } from '@/shared/ui/text';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <Text as="h2" size="2xl" weight="bold" className="mb-4">
        페이지를 찾을 수 없습니다.
      </Text>
      <Text as="p" color="muted" className="mb-6">
        요청하신 페이지가 존재하지 않습니다.
      </Text>
      <NavLink
        href="/"
        className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
      >
        대시보드로 돌아가기
      </NavLink>
    </div>
  );
}
