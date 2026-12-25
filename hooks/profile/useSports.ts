// hooks/profile/useSports.ts
import { useMemo, useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  SKILL_LEVELS,
  SPORTS_DATA,
  getPositionDisplayName,
  getPositionsBySport,
  getSkillLevelName,
  getSportDisplayName,
} from "../../utils/profile/sports";

export const useSports = () => {
  const { language } = useLanguage();
  const [selectedSport, setSelectedSport] = useState<string>("");
  const [selectedPosition, setSelectedPosition] = useState<string>("");
  const [selectedSkillLevel, setSelectedSkillLevel] = useState<string>("");

  const sports = useMemo(() => {
    return SPORTS_DATA.map((sport) => ({
      ...sport,
      displayName: language === "ar" ? sport.nameAr : sport.name,
    }));
  }, [language]);

  const positions = useMemo(() => {
    if (!selectedSport) return [];

    const sportPositions = getPositionsBySport(selectedSport);
    return sportPositions.map((position) => ({
      ...position,
      displayName: language === "ar" ? position.nameAr : position.name,
      displayAbbreviation:
        language === "ar" ? position.abbreviationAr : position.abbreviation,
    }));
  }, [selectedSport, language]);

  const skillLevels = useMemo(() => {
    return SKILL_LEVELS.map((level) => ({
      ...level,
      displayName: language === "ar" ? level.nameAr : level.nameEn,
    }));
  }, [language]);

  const resetSelections = () => {
    setSelectedSport("");
    setSelectedPosition("");
    setSelectedSkillLevel("");
  };

  const setSportAndResetPosition = (sportId: string) => {
    setSelectedSport(sportId);
    setSelectedPosition(""); // Reset position when sport changes
  };

  return {
    sports,
    positions,
    skillLevels,
    selectedSport,
    selectedPosition,
    selectedSkillLevel,
    setSelectedSport: setSportAndResetPosition,
    setSelectedPosition,
    setSelectedSkillLevel,
    resetSelections,
    getSportDisplayName: (sportId: string) =>
      getSportDisplayName(sportId, language),
    getPositionDisplayName: (sportId: string, positionId: string) =>
      getPositionDisplayName(sportId, positionId, language),
    getSkillLevelName: (levelId: string) =>
      getSkillLevelName(levelId, language),
  };
};
