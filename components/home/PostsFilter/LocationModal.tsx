// components/PostsFilter/LocationModal.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Modal, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useFilterData } from "../../../hooks/home/postsFilter/index";
import { useTheme } from "../../../hooks/useTheme";
import { LocationModalProps } from "./types";

export const LocationModal = React.memo<LocationModalProps>(
  ({ visible, activeLocation, onLocationChange, onClose }) => {
    const { t } = useTranslation();
    const theme = useTheme();
    const { isRTL } = useLanguage();
    const { locations } = useFilterData();

    const handleLocationSelect = (locationId: string) => {
      onLocationChange(locationId);
      onClose();
    };

    return (
      <Modal
        visible={visible}
        transparent={true}
        animationType="fade"
        onRequestClose={onClose}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
          }}
          activeOpacity={1}
          onPress={onClose}
        >
          <View
            style={{
              backgroundColor: theme.colors.background.card,
              marginHorizontal: theme.spacing["2xl"],
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.md,
              shadowColor: theme.colors.border.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            {/* Header */}
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: theme.spacing.md,
              }}
            >
              <Text
                style={{
                  fontSize: theme.typography.fontSizes.lg,
                  fontWeight: theme.typography.fontWeights.bold,
                  color: theme.colors.text.primary,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("home.filters.selectLocation")}
              </Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons
                  name="close"
                  size={24}
                  color={theme.colors.text.secondary}
                />
              </TouchableOpacity>
            </View>

            {/* Location Options */}
            {locations.map((location) => (
              <TouchableOpacity
                key={location.id}
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row",
                  alignItems: "center",
                  paddingVertical: theme.spacing.sm,
                  paddingHorizontal: theme.spacing.sm,
                }}
                onPress={() => handleLocationSelect(location.id)}
              >
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: theme.borderRadius.full,
                    borderWidth: 2,
                    borderColor:
                      activeLocation === location.id
                        ? theme.colors.brand.primary
                        : theme.colors.border.secondary,
                    backgroundColor:
                      activeLocation === location.id
                        ? theme.colors.brand.primary
                        : "transparent",
                    [isRTL ? "marginLeft" : "marginRight"]: theme.spacing.sm,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {activeLocation === location.id && (
                    <Ionicons
                      name="checkmark"
                      size={12}
                      color={theme.colors.text.inverse}
                    />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.base,
                      fontWeight: theme.typography.fontWeights.medium,
                      color:
                        activeLocation === location.id
                          ? theme.colors.brand.primary
                          : theme.colors.text.primary,
                      textAlign: isRTL ? "right" : "left",
                    }}
                  >
                    {location.label}
                  </Text>
                  {location.distance && (
                    <Text
                      style={{
                        fontSize: theme.typography.fontSizes.sm,
                        color: theme.colors.text.secondary,
                        marginTop: theme.spacing.xs,
                        textAlign: isRTL ? "right" : "left",
                      }}
                    >
                      {t("home.filters.withinRadius", {
                        distance: location.distance,
                      })}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    );
  }
);

LocationModal.displayName = "LocationModal";
