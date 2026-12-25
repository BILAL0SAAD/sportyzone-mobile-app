import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Payment Method Card Component
const PaymentCard = ({
  type,
  lastFour,
  expiryDate,
  isDefault,
  onPress,
  onDelete,
  onSetDefault,
}: {
  type: "visa" | "mastercard" | "paypal" | "apple_pay";
  lastFour?: string;
  expiryDate?: string;
  isDefault: boolean;
  onPress: () => void;
  onDelete: () => void;
  onSetDefault: () => void;
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const getCardIcon = () => {
    switch (type) {
      case "visa":
        return "card";
      case "mastercard":
        return "card";
      case "paypal":
        return "logo-paypal";
      case "apple_pay":
        return "phone-portrait";
      default:
        return "card";
    }
  };

  const getCardName = () => {
    return t(`settings.payment.cardTypes.${type}`);
  };

  const getCardColor = () => {
    switch (type) {
      case "visa":
        return "#1A1F71";
      case "mastercard":
        return "#EB001B";
      case "paypal":
        return "#0070BA";
      case "apple_pay":
        return "#000000";
      default:
        return colors.brand.primary;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: colors.background.secondary,
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
        borderWidth: isDefault ? 2 : 1,
        borderColor: isDefault ? colors.brand.primary : colors.border.secondary,
      }}
      activeOpacity={0.7}
    >
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            backgroundColor: getCardColor() + "15",
            alignItems: "center",
            justifyContent: "center",
            marginRight: isRTL ? 0 : 16,
            marginLeft: isRTL ? 16 : 0,
          }}
        >
          <Ionicons name={getCardIcon()} size={24} color={getCardColor()} />
        </View>

        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: colors.text.primary,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {getCardName()}
            </Text>
            {isDefault && (
              <View
                style={{
                  backgroundColor: colors.brand.primary,
                  borderRadius: 8,
                  paddingHorizontal: 8,
                  paddingVertical: 2,
                  marginLeft: isRTL ? 0 : 8,
                  marginRight: isRTL ? 8 : 0,
                }}
              >
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: "600",
                    color: colors.text.inverse,
                  }}
                >
                  {t("settings.payment.defaultLabel")}
                </Text>
              </View>
            )}
          </View>

          {lastFour && (
            <Text
              style={{
                fontSize: 14,
                color: colors.text.secondary,
                marginTop: 2,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              •••• •••• •••• {lastFour}
            </Text>
          )}

          {expiryDate && (
            <Text
              style={{
                fontSize: 14,
                color: colors.text.secondary,
                marginTop: 2,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("settings.payment.expires")} {expiryDate}
            </Text>
          )}
        </View>

        <TouchableOpacity
          onPress={() => {
            Alert.alert(
              t("settings.payment.optionsTitle"),
              t("settings.payment.optionsMessage"),
              [
                { text: t("settings.actions.cancel"), style: "cancel" },
                !isDefault && {
                  text: t("settings.payment.setDefault"),
                  onPress: onSetDefault,
                },
                {
                  text: t("settings.actions.delete"),
                  style: "destructive",
                  onPress: onDelete,
                },
              ].filter(Boolean) as any
            );
          }}
          style={{
            width: 32,
            height: 32,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 16,
            backgroundColor: colors.background.tertiary,
          }}
        >
          <Ionicons
            name="ellipsis-horizontal"
            size={16}
            color={colors.text.secondary}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

// Add Payment Method Button
const AddPaymentButton = ({ onPress }: { onPress: () => void }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: colors.background.secondary,
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: colors.border.primary,
        borderStyle: "dashed",
        alignItems: "center",
        justifyContent: "center",
      }}
      activeOpacity={0.7}
    >
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: colors.brand.primary + "15",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 12,
        }}
      >
        <Ionicons name="add" size={24} color={colors.brand.primary} />
      </View>

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: colors.text.primary,
          marginBottom: 4,
          textAlign: isRTL ? "right" : "center",
        }}
      >
        {t("settings.payment.addMethodTitle")}
      </Text>

      <Text
        style={{
          fontSize: 14,
          color: colors.text.secondary,
          textAlign: isRTL ? "right" : "center",
        }}
      >
        {t("settings.payment.addMethodDescription")}
      </Text>
    </TouchableOpacity>
  );
};

export default function PaymentMethodsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  // Mock payment methods data
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: "1",
      type: "visa" as const,
      lastFour: "4242",
      expiryDate: "12/26",
      isDefault: true,
    },
    {
      id: "2",
      type: "mastercard" as const,
      lastFour: "8888",
      expiryDate: "08/25",
      isDefault: false,
    },
    {
      id: "3",
      type: "paypal" as const,
      isDefault: false,
    },
  ]);

  const handleBack = () => {
    router.back();
  };

  const handleAddPayment = () => {
    Alert.alert(
      t("settings.payment.addMethodTitle"),
      t("settings.payment.addMethodMessage"),
      [
        { text: t("settings.actions.cancel"), style: "cancel" },
        {
          text: t("settings.payment.cardTypes.creditDebit"),
          onPress: () => router.push("/payments/add-card"),
        },
        { text: t("settings.payment.cardTypes.paypal"), onPress: () => {} },
        { text: t("settings.payment.cardTypes.apple_pay"), onPress: () => {} },
      ]
    );
  };

  const handleDeletePayment = (id: string) => {
    Alert.alert(
      t("settings.payment.deleteMethodTitle"),
      t("settings.payment.deleteMethodMessage"),
      [
        { text: t("settings.actions.cancel"), style: "cancel" },
        {
          text: t("settings.actions.delete"),
          style: "destructive",
          onPress: () => {
            setPaymentMethods((prev) =>
              prev.filter((method) => method.id !== id)
            );
          },
        },
      ]
    );
  };

  const handleSetDefault = (id: string) => {
    setPaymentMethods((prev) =>
      prev.map((method) => ({
        ...method,
        isDefault: method.id === id,
      }))
    );
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background.primary,
      }}
      edges={["top"]}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: colors.border.secondary,
        }}
      >
        <TouchableOpacity
          onPress={handleBack}
          style={{
            width: 40,
            height: 40,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 20,
            backgroundColor: colors.background.secondary,
          }}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isRTL ? "arrow-forward" : "arrow-back"}
            size={22}
            color={colors.text.primary}
          />
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: colors.text.primary,
            marginLeft: isRTL ? 0 : 16,
            marginRight: isRTL ? 16 : 0,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {t("settings.payment.title")}
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Security Info */}
        <View
          style={{
            backgroundColor: colors.status.success + "10",
            borderRadius: 16,
            padding: 16,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: colors.status.success + "20",
          }}
        >
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Ionicons
              name="shield-checkmark"
              size={20}
              color={colors.status.success}
            />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: colors.status.success,
                marginLeft: isRTL ? 0 : 8,
                marginRight: isRTL ? 8 : 0,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("settings.payment.securePaymentsTitle")}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 14,
              color: colors.text.secondary,
              lineHeight: 20,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("settings.payment.securePaymentsDescription")}
          </Text>
        </View>

        {/* Add Payment Method */}
        <AddPaymentButton onPress={handleAddPayment} />

        {/* Existing Payment Methods */}
        {paymentMethods.length > 0 && (
          <View style={{ marginTop: 12 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: colors.text.primary,
                marginBottom: 16,
                marginLeft: isRTL ? 0 : 4,
                marginRight: isRTL ? 4 : 0,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("settings.payment.yourMethodsTitle")}
            </Text>

            {paymentMethods.map((method) => (
              <PaymentCard
                key={method.id}
                type={method.type}
                lastFour={method.lastFour}
                expiryDate={method.expiryDate}
                isDefault={method.isDefault}
                onPress={() => {}}
                onDelete={() => handleDeletePayment(method.id)}
                onSetDefault={() => handleSetDefault(method.id)}
              />
            ))}
          </View>
        )}

        {/* Payment Settings */}
        <View style={{ marginTop: 24 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: colors.text.primary,
              marginBottom: 16,
              marginLeft: isRTL ? 0 : 4,
              marginRight: isRTL ? 4 : 0,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("settings.payment.settingsTitle")}
          </Text>

          <TouchableOpacity
            style={{
              backgroundColor: colors.background.secondary,
              borderRadius: 16,
              padding: 20,
              marginBottom: 12,
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
            }}
            activeOpacity={0.7}
          >
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: colors.brand.primary + "15",
                alignItems: "center",
                justifyContent: "center",
                marginRight: isRTL ? 0 : 16,
                marginLeft: isRTL ? 16 : 0,
              }}
            >
              <Ionicons
                name="receipt-outline"
                size={20}
                color={colors.brand.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: colors.text.primary,
                  marginBottom: 4,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("settings.payment.billingHistoryTitle")}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: colors.text.secondary,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("settings.payment.billingHistoryDescription")}
              </Text>
            </View>

            <Ionicons
              name={isRTL ? "chevron-back" : "chevron-forward"}
              size={20}
              color={colors.text.tertiary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: colors.background.secondary,
              borderRadius: 16,
              padding: 20,
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
            }}
            activeOpacity={0.7}
          >
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: colors.brand.primary + "15",
                alignItems: "center",
                justifyContent: "center",
                marginRight: isRTL ? 0 : 16,
                marginLeft: isRTL ? 16 : 0,
              }}
            >
              <Ionicons
                name="settings-outline"
                size={20}
                color={colors.brand.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: colors.text.primary,
                  marginBottom: 4,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("settings.payment.autoPayTitle")}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: colors.text.secondary,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("settings.payment.autoPayDescription")}
              </Text>
            </View>

            <Ionicons
              name={isRTL ? "chevron-back" : "chevron-forward"}
              size={20}
              color={colors.text.tertiary}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
