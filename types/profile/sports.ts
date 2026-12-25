// types/profile/sports.ts
export interface Sport {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  positions: Position[];
}

export interface Position {
  id: string;
  name: string;
  nameAr: string;
  abbreviation: string;
  abbreviationAr: string;
}

export interface SportPosition {
  sportId: string;
  positionId: string;
  level?: "beginner" | "intermediate" | "advanced" | "professional";
}
