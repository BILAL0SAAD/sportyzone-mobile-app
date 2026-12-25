// components/home/Header/types.ts
export interface User {
  name?: string;
  photoURL?: string;
  location?: string;
}

export interface HeaderProps {
  user: User | null;
}

export interface UserAvatarProps {
  user: User | null;
  onPress: () => void;
}

export interface UserInfoProps {
  user: User | null;
}

export interface HeaderActionsProps {
  onSearchPress: () => void;
  onNotificationsPress: () => void;
  notificationCount?: number;
}
