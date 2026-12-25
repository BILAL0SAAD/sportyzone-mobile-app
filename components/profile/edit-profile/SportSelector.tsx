import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";

interface SportSelectorProps {
  label: string;
  value: string;
  onSelect: (sport: string) => void;
  required?: boolean;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

const SPORTS = [
  { name: "Football", emoji: "⚽" },
  { name: "Basketball", emoji: "🏀" },
  { name: "Tennis", emoji: "🎾" },
  { name: "Swimming", emoji: "🏊‍♀️" },
  { name: "Running", emoji: "🏃‍♀️" },
  { name: "Cycling", emoji: "🚴‍♀️" },
  { name: "Volleyball", emoji: "🏐" },
  { name: "Baseball", emoji: "⚾" },
  { name: "American Football", emoji: "🏈" },
  { name: "Golf", emoji: "⛳" },
  { name: "Boxing", emoji: "🥊" },
  { name: "Martial Arts", emoji: "🥋" },
  { name: "Yoga", emoji: "🧘‍♀️" },
  { name: "Gym/Fitness", emoji: "💪" },
  { name: "Rock Climbing", emoji: "🧗‍♀️" },
  { name: "Hiking", emoji: "🥾" },
  { name: "Skiing", emoji: "⛷️" },
  { name: "Snowboarding", emoji: "🏂" },
  { name: "Surfing", emoji: "🏄‍♀️" },
  { name: "Cricket", emoji: "🏏" },
  { name: "Rugby", emoji: "🏉" },
  { name: "Hockey", emoji: "🏒" },
];

export const SportSelector: React.FC<SportSelectorProps> = ({
  label,
  value,
  onSelect,
  required = false,
  error,
  icon,
}) => {
  const { t } = useTranslation();
  const { colors, isDark } = useTheme();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const borderColor = error ? colors.status.error : colors.border.primary;

  const getSelectedSportDisplay = () => {
    if (!value) return t("profile.form.selectSport", "Select your sport");
    const sport = SPORTS.find((s) => s.name === value);
    return sport ? `${sport.emoji} ${sport.name}` : value;
  };

  const handleSportSelect = (sport: { name: string; emoji: string }) => {
    onSelect(sport.name);
    setIsModalVisible(false);
  };

  return (
    <View style={{ marginBottom: 16 }}>
      {/* Label */}
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={16}
            color={colors.brand.primary}
            style={{ marginRight: 8 }}
          />
        )}
        <Text
          style={{
            fontSize: 14,
            fontWeight: "500",
            flex: 1,
            color: colors.text.primary,
          }}
        >
          {label}
          {required && <Text style={{ color: colors.status.error }}> *</Text>}
        </Text>
        {!required && (
          <Text style={{ fontSize: 12, color: colors.text.tertiary }}>
            {t("profile.form.optional")}
          </Text>
        )}
      </View>

      {/* Selector Button */}
      <TouchableOpacity
        onPress={() => setIsModalVisible(true)}
        style={{
          borderWidth: 1,
          borderColor,
          borderRadius: 8,
          padding: 16,
          backgroundColor: colors.background.secondary,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            color: value ? colors.text.primary : colors.text.placeholder,
            fontSize: 16,
          }}
        >
          {getSelectedSportDisplay()}
        </Text>
        <Ionicons name="chevron-down" size={20} color={colors.brand.primary} />
      </TouchableOpacity>

      {/* Error Message */}
      {error && (
        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}
        >
          <Ionicons
            name="alert-circle"
            size={16}
            color={colors.status.error}
            style={{ marginRight: 6 }}
          />
          <Text style={{ fontSize: 14, flex: 1, color: colors.status.error }}>
            {error}
          </Text>
        </View>
      )}

      {/* Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View
          style={{
            flex: 1,
            backgroundColor: colors.background.primary,
          }}
        >
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 16,
              borderBottomWidth: 1,
              borderBottomColor: colors.border.primary,
            }}
          >
            <TouchableOpacity onPress={() => setIsModalVisible(false)}>
              <Text style={{ fontSize: 18, color: colors.brand.primary }}>
                {t("common.cancel")}
              </Text>
            </TouchableOpacity>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: colors.text.primary,
              }}
            >
              {t("profile.form.selectSport", "Select Sport")}
            </Text>
            <View style={{ width: 60 }} />
          </View>

          {/* Sports List */}
          <ScrollView style={{ flex: 1 }}>
            {SPORTS.map((sport) => (
              <TouchableOpacity
                key={sport.name}
                onPress={() => handleSportSelect(sport)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border.secondary,
                }}
              >
                <Text style={{ fontSize: 24, marginRight: 12 }}>
                  {sport.emoji}
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    color: colors.text.primary,
                    flex: 1,
                    fontWeight: "400",
                  }}
                >
                  {sport.name}
                </Text>
                {value === sport.name && (
                  <Ionicons
                    name="checkmark"
                    size={20}
                    color={colors.brand.primary}
                  />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};
