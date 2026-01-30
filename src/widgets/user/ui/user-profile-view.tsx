import { User } from '@/entities/user/model';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Text } from '@/shared/ui/text';

interface UserProfileViewProps {
  user?: User;
  isLoading: boolean;
}

export function UserProfileView({ user, isLoading }: UserProfileViewProps) {
  if (isLoading) return <div className="p-4">Loading user info...</div>;
  if (!user) return null;

  return (
    <div className="space-y-6">
      <Text as="h2" size="2xl" weight="bold" className="tracking-tight">
        회원정보
      </Text>

      <Card>
        <CardHeader>
          <CardTitle>내 프로필</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Text as="label" size="sm" weight="medium" color="muted">
              이름
            </Text>
            <Text as="p" size="lg" weight="semibold">
              {user.name}
            </Text>
          </div>
          <div>
            <Text as="label" size="sm" weight="medium" color="muted">
              메모
            </Text>
            <Text as="p">{user.memo}</Text>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
