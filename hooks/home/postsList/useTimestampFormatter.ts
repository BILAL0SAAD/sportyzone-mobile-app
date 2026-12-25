// hooks/home/postsList/useTimestampFormatter.ts
import { useTranslation } from "react-i18next";

export const useTimestampFormatter = () => {
  const { i18n } = useTranslation();

  const formatTimestamp = (date: Date): string => {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInHours < 24) {
      if (diffInHours === 0) {
        return i18n.language === "ar" ? "الآن" : "Now";
      } else if (diffInHours === 1) {
        return i18n.language === "ar" ? "منذ ساعة واحدة" : "1 hour ago";
      } else if (diffInHours === 2) {
        return i18n.language === "ar" ? "منذ ساعتين" : "2 hours ago";
      } else if (diffInHours < 11) {
        return i18n.language === "ar"
          ? `منذ ${diffInHours} ساعات`
          : `${diffInHours} hours ago`;
      } else {
        return i18n.language === "ar"
          ? `منذ ${diffInHours} ساعة`
          : `${diffInHours} hours ago`;
      }
    } else if (diffInDays === 1) {
      return i18n.language === "ar" ? "منذ يوم واحد" : "1 day ago";
    } else if (diffInDays === 2) {
      return i18n.language === "ar" ? "منذ يومين" : "2 days ago";
    } else if (diffInDays < 11) {
      return i18n.language === "ar"
        ? `منذ ${diffInDays} أيام`
        : `${diffInDays} days ago`;
    } else {
      return i18n.language === "ar"
        ? `منذ ${diffInDays} يوماً`
        : `${diffInDays} days ago`;
    }
  };

  return { formatTimestamp };
};
