// hooks/home/postsList/usePostsData.ts - FIXED VERSION
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert } from "react-native";
import { Post } from "../../../components/home/PostsList/types";
import { useTimestampFormatter } from "./useTimestampFormatter";

export const usePostsData = () => {
  const { t, i18n } = useTranslation();
  const { formatTimestamp } = useTimestampFormatter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // Make sure your sample posts have the correct type
  const getSamplePosts = useCallback((): Post[] => {
    const now = new Date();

    return [
      {
        id: "1",
        type: "player",
        content:
          i18n.language === "ar"
            ? "أبحث عن لاعبين إضافيين لمباراة كرة القدم غداً مساءً. نحتاج لاعب وسط ومدافع. روح فريق رائعة ومستوى تنافسي عالي!"
            : "Looking for 2 more players for our football match tomorrow evening. We need a midfielder and a defender. Great team spirit and competitive level!",
        user: {
          id: "user1",
          name: i18n.language === "ar" ? "Ahmed Hassan" : "Ahmed Hassan",
          photo:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          rating: 4.8,
          verified: true,
          position: i18n.language === "ar" ? "مهاجم" : "Forward",
          teamName: i18n.language === "ar" ? "نادي النسور" : "Eagles FC",
        },
        booking: {
          id: "booking1",
          venue:
            i18n.language === "ar"
              ? "ملعب المدينة الرياضية"
              : "Sports City Stadium",
          date: "2024-02-01",
          time: "18:00",
          sport: "football",
          isOutdoor: true,
          price: 50,
          weather: {
            temp: 28,
            condition: "sunny",
            humidity: 65,
            windSpeed: 12,
          },
          facilities: ["Parking", "Changing Room", "Water", "First Aid"],
        },
        interactions: { likes: 15, comments: 8, shares: 3, interested: 12 },
        timestamp: "",
        timestampDate: new Date(now.getTime() - 2 * 60 * 60 * 1000),
        urgency: "high",
        tags:
          i18n.language === "ar"
            ? ["لاعب وسط", "مدافع", "تنافسي"]
            : ["midfielder", "defender", "competitive"],
        isLiked: false,
        isInterested: true,
        level: "advanced",
      },
      {
        id: "2",
        type: "team",
        content:
          i18n.language === "ar"
            ? "انضم إلى فريق كرة السلة لمباراة ودية نهاية الأسبوع! نبحث عن لاعبين مهرة في أي مستوى. أحضر أفضل ما لديك!"
            : "Join our basketball team for a friendly match this weekend! Looking for skilled players at any level. Bring your A-game!",
        user: {
          id: "user2",
          name: i18n.language === "ar" ? "برييا شارما" : "رييا شارما",
          photo:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
          rating: 4.5,
          verified: false,
          position: i18n.language === "ar" ? "صانع ألعاب" : "Point Guard",
          teamName:
            i18n.language === "ar" ? "الصواعق الرعدية" : "Thunder Bolts",
        },
        booking: {
          id: "booking2",
          venue: i18n.language === "ar" ? "Community Gym" : "Community Gym",
          date: "2024-02-02",
          time: "14:00",
          sport: "basketball",
          isOutdoor: false,
          price: 30,
          weather: { temp: 22, condition: "cloudy", humidity: 70 },
          facilities: ["Locker Room", "Water", "Scoreboard"],
        },
        interactions: { likes: 10, comments: 4, shares: 2, interested: 8 },
        timestamp: "",
        timestampDate: new Date(now.getTime() - 5 * 60 * 60 * 1000),
        urgency: "medium",
        tags:
          i18n.language === "ar"
            ? ["فريق", "أي مستوى", "ودي"]
            : ["team", "any level", "friendly"],
        isLiked: true,
        isInterested: false,
        level: "any",
      },
      {
        id: "3",
        type: "match",
        content:
          i18n.language === "ar"
            ? "مباراة تنس مفتوحة بعد الظهر! جميع مستويات المهارة مرحب بها. أحضر مضربك وانضم للمتعة!"
            : "Open tennis match this afternoon! All skill levels welcome. Bring your racket and join the fun!",
        user: {
          id: "user3",
          name: i18n.language === "ar" ? "كارلوس ريفيرا" : "Carlos Rivera",
          photo:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          rating: 4.7,
          verified: true,
          position: i18n.language === "ar" ? "مدرب" : "Coach",
          teamName: i18n.language === "ar" ? "نادي التنس" : "Tennis Club",
        },
        booking: {
          id: "booking3",
          venue:
            i18n.language === "ar"
              ? "ملاعب الحديقة المركزية"
              : "لاعب الحديقة المركزية",
          date: "2024-02-03",
          time: "15:00",
          sport: "tennis",
          isOutdoor: true,
          price: 20,
          weather: { temp: 25, condition: "partly cloudy", windSpeed: 8 },
          facilities: ["Water", "Restrooms"],
        },
        interactions: { likes: 8, comments: 3, shares: 1, interested: 6 },
        timestamp: "",
        timestampDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        urgency: "low",
        tags:
          i18n.language === "ar"
            ? ["مباراة مفتوحة", "جميع المستويات"]
            : ["open match", "all levels"],
        isLiked: false,
        isInterested: false,
        level: "intermediate",
      },
    ];
  }, [i18n.language]);

  // FIXED: Properly memoized loadPosts function
  const loadPosts = useCallback(
    async (filter: string, sport: string) => {
      console.log("loadPosts called with filter:", filter, "sport:", sport);
      setLoading(true);

      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        let samplePosts = getSamplePosts();

        // Set timestamps based on current language
        samplePosts = samplePosts.map((post) => ({
          ...post,
          timestamp: post.timestampDate
            ? formatTimestamp(post.timestampDate)
            : post.timestamp,
        }));

        let filteredPosts = samplePosts;

        if (filter !== "all") {
          filteredPosts = filteredPosts.filter((post) => post.type === filter);
        }

        if (sport !== "all") {
          filteredPosts = filteredPosts.filter(
            (post) => post.booking.sport === sport
          );
        }

        console.log("Filtered posts:", filteredPosts.length);
        setPosts(filteredPosts);
      } catch (error) {
        console.error("Error loading posts:", error);
        Alert.alert(t("common.error"), t("home.posts.loadError"));
        setPosts([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    },
    [getSamplePosts, formatTimestamp, t] // REMOVED onRefresh from dependencies
  );

  return {
    posts,
    loading,
    setPosts,
    loadPosts,
  };
};
