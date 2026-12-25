// utils/profile/sports.ts
import { Sport } from "../../types/profile/sports";

export const SPORTS_DATA: Sport[] = [
  {
    id: "football",
    name: "Football/Soccer",
    nameAr: "كرة القدم",
    icon: "football",
    positions: [
      {
        id: "gk",
        name: "Goalkeeper",
        nameAr: "حارس مرمى",
        abbreviation: "GK",
        abbreviationAr: "ح.م",
      },
      {
        id: "cb",
        name: "Center Back",
        nameAr: "مدافع وسط",
        abbreviation: "CB",
        abbreviationAr: "م.و",
      },
      {
        id: "lb",
        name: "Left Back",
        nameAr: "مدافع أيسر",
        abbreviation: "LB",
        abbreviationAr: "م.أ",
      },
      {
        id: "rb",
        name: "Right Back",
        nameAr: "مدافع أيمن",
        abbreviation: "RB",
        abbreviationAr: "م.ي",
      },
      {
        id: "cdm",
        name: "Defensive Midfielder",
        nameAr: "متوسط دفاعي",
        abbreviation: "CDM",
        abbreviationAr: "م.د",
      },
      {
        id: "cm",
        name: "Central Midfielder",
        nameAr: "متوسط وسط",
        abbreviation: "CM",
        abbreviationAr: "م.م",
      },
      {
        id: "cam",
        name: "Attacking Midfielder",
        nameAr: "متوسط هجومي",
        abbreviation: "CAM",
        abbreviationAr: "م.ه",
      },
      {
        id: "lw",
        name: "Left Winger",
        nameAr: "جناح أيسر",
        abbreviation: "LW",
        abbreviationAr: "ج.أ",
      },
      {
        id: "rw",
        name: "Right Winger",
        nameAr: "جناح أيمن",
        abbreviation: "RW",
        abbreviationAr: "ج.ي",
      },
      {
        id: "st",
        name: "Striker",
        nameAr: "مهاجم",
        abbreviation: "ST",
        abbreviationAr: "مه",
      },
    ],
  },
  {
    id: "basketball",
    name: "Basketball",
    nameAr: "كرة السلة",
    icon: "basketball",
    positions: [
      {
        id: "pg",
        name: "Point Guard",
        nameAr: "حارس النقطة",
        abbreviation: "PG",
        abbreviationAr: "ح.ن",
      },
      {
        id: "sg",
        name: "Shooting Guard",
        nameAr: "حارس التسديد",
        abbreviation: "SG",
        abbreviationAr: "ح.ت",
      },
      {
        id: "sf",
        name: "Small Forward",
        nameAr: "جناح صغير",
        abbreviation: "SF",
        abbreviationAr: "ج.ص",
      },
      {
        id: "pf",
        name: "Power Forward",
        nameAr: "جناح قوي",
        abbreviation: "PF",
        abbreviationAr: "ج.ق",
      },
      {
        id: "c",
        name: "Center",
        nameAr: "وسط",
        abbreviation: "C",
        abbreviationAr: "و",
      },
    ],
  },
  {
    id: "tennis",
    name: "Tennis",
    nameAr: "التنس",
    icon: "tennisball",
    positions: [
      {
        id: "singles",
        name: "Singles Player",
        nameAr: "لاعب فردي",
        abbreviation: "SP",
        abbreviationAr: "ل.ف",
      },
      {
        id: "doubles",
        name: "Doubles Player",
        nameAr: "لاعب زوجي",
        abbreviation: "DP",
        abbreviationAr: "ل.ز",
      },
    ],
  },
  {
    id: "volleyball",
    name: "Volleyball",
    nameAr: "الكرة الطائرة",
    icon: "basketball",
    positions: [
      {
        id: "setter",
        name: "Setter",
        nameAr: "معد",
        abbreviation: "S",
        abbreviationAr: "م",
      },
      {
        id: "outside",
        name: "Outside Hitter",
        nameAr: "ضارب خارجي",
        abbreviation: "OH",
        abbreviationAr: "ض.خ",
      },
      {
        id: "middle",
        name: "Middle Blocker",
        nameAr: "حائط وسط",
        abbreviation: "MB",
        abbreviationAr: "ح.و",
      },
      {
        id: "opposite",
        name: "Opposite Hitter",
        nameAr: "ضارب مقابل",
        abbreviation: "OP",
        abbreviationAr: "ض.م",
      },
      {
        id: "libero",
        name: "Libero",
        nameAr: "ليبرو",
        abbreviation: "L",
        abbreviationAr: "ل",
      },
    ],
  },
  {
    id: "swimming",
    name: "Swimming",
    nameAr: "السباحة",
    icon: "water",
    positions: [
      {
        id: "freestyle",
        name: "Freestyle",
        nameAr: "حرة",
        abbreviation: "FR",
        abbreviationAr: "ح",
      },
      {
        id: "backstroke",
        name: "Backstroke",
        nameAr: "ظهر",
        abbreviation: "BK",
        abbreviationAr: "ظ",
      },
      {
        id: "breaststroke",
        name: "Breaststroke",
        nameAr: "صدر",
        abbreviation: "BR",
        abbreviationAr: "ص",
      },
      {
        id: "butterfly",
        name: "Butterfly",
        nameAr: "فراشة",
        abbreviation: "FL",
        abbreviationAr: "ف",
      },
      {
        id: "medley",
        name: "Individual Medley",
        nameAr: "متنوع فردي",
        abbreviation: "IM",
        abbreviationAr: "م.ف",
      },
    ],
  },
  {
    id: "cricket",
    name: "Cricket",
    nameAr: "الكريكت",
    icon: "baseball",
    positions: [
      {
        id: "batsman",
        name: "Batsman",
        nameAr: "ضارب",
        abbreviation: "BAT",
        abbreviationAr: "ض",
      },
      {
        id: "bowler",
        name: "Bowler",
        nameAr: "رامي",
        abbreviation: "BOW",
        abbreviationAr: "ر",
      },
      {
        id: "allrounder",
        name: "All-rounder",
        nameAr: "شامل",
        abbreviation: "AR",
        abbreviationAr: "ش",
      },
      {
        id: "wicketkeeper",
        name: "Wicket Keeper",
        nameAr: "حارس الأهداف",
        abbreviation: "WK",
        abbreviationAr: "ح.أ",
      },
    ],
  },
  {
    id: "badminton",
    name: "Badminton",
    nameAr: "الريشة الطائرة",
    icon: "tennisball",
    positions: [
      {
        id: "singles",
        name: "Singles Player",
        nameAr: "لاعب فردي",
        abbreviation: "SP",
        abbreviationAr: "ل.ف",
      },
      {
        id: "doubles",
        name: "Doubles Player",
        nameAr: "لاعب زوجي",
        abbreviation: "DP",
        abbreviationAr: "ل.ز",
      },
    ],
  },
  {
    id: "table_tennis",
    name: "Table Tennis",
    nameAr: "تنس الطاولة",
    icon: "tennisball",
    positions: [
      {
        id: "singles",
        name: "Singles Player",
        nameAr: "لاعب فردي",
        abbreviation: "SP",
        abbreviationAr: "ل.ف",
      },
      {
        id: "doubles",
        name: "Doubles Player",
        nameAr: "لاعب زوجي",
        abbreviation: "DP",
        abbreviationAr: "ل.ز",
      },
    ],
  },
];

export const getSportById = (sportId: string): Sport | undefined => {
  return SPORTS_DATA.find((sport) => sport.id === sportId);
};

export const getPositionsBySport = (sportId: string) => {
  const sport = getSportById(sportId);
  return sport ? sport.positions : [];
};

export const getPositionById = (sportId: string, positionId: string) => {
  const positions = getPositionsBySport(sportId);
  return positions.find((position) => position.id === positionId);
};

export const getSportDisplayName = (
  sportId: string,
  language: "en" | "ar"
): string => {
  const sport = getSportById(sportId);
  if (!sport) return sportId;
  return language === "ar" ? sport.nameAr : sport.name;
};

export const getPositionDisplayName = (
  sportId: string,
  positionId: string,
  language: "en" | "ar"
): string => {
  const position = getPositionById(sportId, positionId);
  if (!position) return positionId;
  return language === "ar" ? position.nameAr : position.name;
};

export const getPositionAbbreviation = (
  sportId: string,
  positionId: string,
  language: "en" | "ar"
): string => {
  const position = getPositionById(sportId, positionId);
  if (!position) return positionId;
  return language === "ar" ? position.abbreviationAr : position.abbreviation;
};

// Skill levels
export const SKILL_LEVELS = [
  { id: "beginner", nameEn: "Beginner", nameAr: "مبتدئ" },
  { id: "intermediate", nameEn: "Intermediate", nameAr: "متوسط" },
  { id: "advanced", nameEn: "Advanced", nameAr: "متقدم" },
  { id: "professional", nameEn: "Professional", nameAr: "محترف" },
];

export const getSkillLevelName = (
  levelId: string,
  language: "en" | "ar"
): string => {
  const level = SKILL_LEVELS.find((l) => l.id === levelId);
  if (!level) return levelId;
  return language === "ar" ? level.nameAr : level.nameEn;
};
