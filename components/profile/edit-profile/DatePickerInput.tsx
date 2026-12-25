// Step 2: Updated DatePickerInput.tsx
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../../hooks/useTheme"; // Updated import

interface DatePickerInputProps {
  label: string;
  value: string;
  onSelect: (date: string) => void;
  required?: boolean;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  description?: string;
}

export const DatePickerInput: React.FC<DatePickerInputProps> = ({
  label,
  value,
  onSelect,
  required = false,
  error,
  icon,
  description,
}) => {
  const { t } = useTranslation();
  const { colors, isDark } = useTheme(); // Updated to use theme hook
  const [isVisible, setIsVisible] = useState(false);

  const borderColor = error ? colors.status.error : colors.border.primary;

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getDateValue = () => {
    if (!value) return new Date(2000, 0, 1);
    return new Date(value);
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setIsVisible(Platform.OS === "ios");
    if (selectedDate) {
      const dateString = selectedDate.toISOString().split("T")[0];
      onSelect(dateString);
    }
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

      {/* Description */}
      {description && (
        <Text
          style={{
            fontSize: 12,
            marginBottom: 8,
            color: colors.text.secondary,
          }}
        >
          {description}
        </Text>
      )}

      {/* Date Button */}
      <TouchableOpacity
        onPress={() => setIsVisible(true)}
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
          {value
            ? formatDate(value)
            : t("profile.form.selectDate", "Select date")}
        </Text>
        <Ionicons
          name="calendar-outline"
          size={20}
          color={colors.text.secondary}
        />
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

      {/* Date Picker */}
      {isVisible && (
        <DateTimePicker
          value={getDateValue()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleDateChange}
          maximumDate={new Date()}
          themeVariant={isDark ? "dark" : "light"}
        />
      )}
    </View>
  );
};
