'use client';

import { useUserProfile } from '../model/use-user-profile';
import { UserProfileView } from './user-profile-view';

export function UserProfile() {
  const { user, isLoading } = useUserProfile();

  return <UserProfileView user={user} isLoading={isLoading} />;
}
