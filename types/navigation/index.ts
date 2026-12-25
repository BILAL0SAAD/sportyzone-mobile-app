// types/navigation/index.ts - NAVIGATION TYPES
export type RootStackParamList = {
  Home: undefined;
  Profile: { userId: string };
  Chat: { userId: string };
  Club: { teamName: string };
  CreatePost: undefined;
  Booking: { bookingId: string };
  Search: { query?: string };
  Notifications: undefined;
};

export interface NavigationProps {
  navigation: any; // Replace with proper navigation type
  route: any;
}
