// components/home/PostsList/types.ts
export interface Post {
  id: string;
  type: "player" | "team" | "match";
  content: string;
  user: {
    id: string;
    name: string;
    photo: string;
    rating: number;
    verified?: boolean;
    position?: string;
    teamName?: string;
  };
  booking: {
    id: string;
    venue: string;
    date: string;
    time: string;
    sport: string;
    isOutdoor: boolean;
    price: number;
    weather?: {
      temp: number;
      condition: string;
      humidity?: number;
      windSpeed?: number;
    };
    facilities?: string[];
  };
  interactions: {
    likes: number;
    comments: number;
    shares: number;
    interested: number;
  };
  timestamp: string;
  timestampDate?: Date;
  urgency?: "low" | "medium" | "high";
  tags?: string[];
  isLiked?: boolean;
  isInterested?: boolean;
  level: "beginner" | "intermediate" | "advanced" | "any";
}

export interface PostsListProps {
  filter: string;
  sport: string;
  onRefresh?: () => void;
}

export interface LoadingStateProps {
  // No props needed for loading state
}

export interface EmptyStateProps {
  onCreatePost: () => void;
}
