export type PostType = "need_player" | "team_vs_team" | "open_match";
export type Sport =
  | "football"
  | "basketball"
  | "volleyball"
  | "tennis"
  | "cricket";
export type SkillLevel = "beginner" | "intermediate" | "advanced" | "any";

export interface Booking {
  id: string;
  venueName: string;
  date: string;
  time: string;
  sport: Sport;
  duration: string;
  price: number;
}

export interface PostFormData {
  postType: PostType;
  selectedSport: Sport;
  content: string;
  selectedBooking: string | null;
  playersNeeded: string;
  skillLevel: SkillLevel;
}

export interface CreatePostProps {
  onPostCreated?: () => void;
}

export interface PostTypeConfig {
  id: PostType;
  label: string;
  description: string;
  icon: string;
  gradient: string[];
}

export interface SportConfig {
  id: Sport;
  label: string;
  icon: string;
  color: string;
}

export interface SkillLevelConfig {
  id: string;
  label: string;
  description: string;
  icon: string;
}
