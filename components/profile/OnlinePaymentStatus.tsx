import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../hooks/useTheme";

interface PaymentMethod {
  id: string;
  type: "card" | "bank" | "digital";
  name: string;
  lastFour?: string;
  icon: string;
  isDefault: boolean;
}

interface RecentTransaction {
  id: string;
  type: "payment" | "refund";
  amount: number;
  currency: string;
  venue: string;
  date: string;
  status: "completed" | "pending" | "failed";
}

interface OnlinePaymentStatusProps {
  paymentMethods?: PaymentMethod[];
  recentTransactions?: RecentTransaction[];
  onAddPaymentMethod?: () => void;
  onViewAllTransactions?: () => void;
  onManagePayments?: () => void;
}

const mockPaymentMethods: PaymentMethod[] = [
  {
    id: "1",
    type: "card",
    name: "Visa Card",
    lastFour: "4532",
    icon: "card",
    isDefault: true,
  },
  {
    id: "2",
    type: "digital",
    name: "Apple Pay",
    icon: "phone-portrait",
    isDefault: false,
  },
];

const mockTransactions: RecentTransaction[] = [
  {
    id: "1",
    type: "payment",
    amount: 250,
    currency: "AED",
    venue: "Al Wasl Sports Club",
    date: "2024-12-14",
    status: "completed",
  },
  {
    id: "2",
    type: "payment",
    amount: 180,
    currency: "AED",
    venue: "Dubai Sports City",
    date: "2024-12-13",
    status: "completed",
  },
];

export const OnlinePaymentStatus: React.FC<OnlinePaymentStatusProps> = ({
  paymentMethods = mockPaymentMethods,
  recentTransactions = mockTransactions,
  onAddPaymentMethod,
  onViewAllTransactions,
  onManagePayments,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isRTL } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return theme.colors.status.success;
      case "pending":
        return theme.colors.status.warning;
      case "failed":
        return theme.colors.status.error;
      default:
        return theme.colors.text.secondary;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(isRTL ? "ar-SA" : "en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const getTotalSpent = () => {
    return recentTransactions
      .filter((t) => t.type === "payment" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
  };

  return (
    <View
      style={{
        backgroundColor: theme.colors.background.card,
        marginHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.lg,
        borderRadius: theme.borderRadius.xl,
        borderWidth: 1,
        borderColor: theme.colors.border.primary,
      }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: theme.spacing.lg,
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing.md,
        }}
      >
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: theme.colors.status.success + "20",
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.sm,
              marginRight: isRTL ? 0 : theme.spacing.md,
              marginLeft: isRTL ? theme.spacing.md : 0,
            }}
          >
            <Ionicons
              name="card"
              size={20}
              color={theme.colors.status.success}
            />
          </View>
          <Text
            style={{
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.semibold,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("profile.payment.title")}
          </Text>
        </View>

        <TouchableOpacity onPress={onManagePayments} activeOpacity={0.7}>
          <Text
            style={{
              fontSize: theme.typography.fontSizes.sm,
              color: theme.colors.brand.primary,
              fontWeight: theme.typography.fontWeights.medium,
            }}
          >
            {t("common.manage")}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Payment Summary */}
      <View
        style={{
          backgroundColor: theme.colors.brand.primaryLight,
          marginHorizontal: theme.spacing.lg,
          borderRadius: theme.borderRadius.lg,
          padding: theme.spacing.md,
          marginBottom: theme.spacing.md,
        }}
      >
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.sm,
                color: theme.colors.brand.primary,
                fontWeight: theme.typography.fontWeights.medium,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("profile.payment.thisMonth")}
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSizes["2xl"],
                fontWeight: theme.typography.fontWeights.bold,
                color: theme.colors.brand.primary,
                marginTop: theme.spacing.xs / 2,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {getTotalSpent()} AED
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.xs,
                color: theme.colors.brand.primary,
                opacity: 0.8,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {recentTransactions.length} {t("profile.payment.transactions")}
            </Text>
          </View>

          <View
            style={{
              backgroundColor: theme.colors.brand.primary,
              borderRadius: theme.borderRadius.full,
              padding: theme.spacing.md,
            }}
          >
            <Ionicons name="trending-up" size={24} color="white" />
          </View>
        </View>
      </View>

      {/* Payment Methods */}
      <View style={{ paddingHorizontal: theme.spacing.lg }}>
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: theme.spacing.sm,
          }}
        >
          <Text
            style={{
              fontSize: theme.typography.fontSizes.base,
              fontWeight: theme.typography.fontWeights.semibold,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("profile.payment.paymentMethods")}
          </Text>

          <TouchableOpacity onPress={onAddPaymentMethod} activeOpacity={0.7}>
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
              }}
            >
              <Ionicons
                name="add-circle-outline"
                size={16}
                color={theme.colors.brand.primary}
                style={{
                  marginRight: isRTL ? 0 : theme.spacing.xs / 2,
                  marginLeft: isRTL ? theme.spacing.xs / 2 : 0,
                }}
              />
              <Text
                style={{
                  fontSize: theme.typography.fontSizes.sm,
                  color: theme.colors.brand.primary,
                  fontWeight: theme.typography.fontWeights.medium,
                }}
              >
                {t("profile.payment.addMethod")}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {paymentMethods.slice(0, 2).map((method, index) => (
          <View
            key={method.id}
            style={{
              backgroundColor: theme.colors.background.secondary,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.md,
              marginBottom: theme.spacing.sm,
              borderWidth: 1,
              borderColor: method.isDefault
                ? theme.colors.brand.primary + "40"
                : theme.colors.border.secondary,
            }}
          >
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row",
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: theme.colors.background.primary,
                    borderRadius: theme.borderRadius.md,
                    padding: theme.spacing.sm,
                    marginRight: isRTL ? 0 : theme.spacing.md,
                    marginLeft: isRTL ? theme.spacing.md : 0,
                  }}
                >
                  <Ionicons
                    name={method.icon as any}
                    size={20}
                    color={theme.colors.text.primary}
                  />
                </View>

                <View>
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.base,
                      fontWeight: theme.typography.fontWeights.medium,
                      color: theme.colors.text.primary,
                      textAlign: isRTL ? "right" : "left",
                    }}
                  >
                    {method.name}
                  </Text>
                  {method.lastFour && (
                    <Text
                      style={{
                        fontSize: theme.typography.fontSizes.sm,
                        color: theme.colors.text.secondary,
                        marginTop: theme.spacing.xs / 2,
                        textAlign: isRTL ? "right" : "left",
                      }}
                    >
                      •••• {method.lastFour}
                    </Text>
                  )}
                </View>
              </View>

              {method.isDefault && (
                <View
                  style={{
                    backgroundColor: theme.colors.brand.primary,
                    borderRadius: theme.borderRadius.sm,
                    paddingHorizontal: theme.spacing.xs,
                    paddingVertical: 2,
                  }}
                >
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.xs,
                      color: "white",
                      fontWeight: theme.typography.fontWeights.medium,
                    }}
                  >
                    {t("profile.payment.default")}
                  </Text>
                </View>
              )}
            </View>
          </View>
        ))}
      </View>

      {/* Recent Transactions */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg,
          marginTop: theme.spacing.md,
        }}
      >
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: theme.spacing.sm,
          }}
        >
          <Text
            style={{
              fontSize: theme.typography.fontSizes.base,
              fontWeight: theme.typography.fontWeights.semibold,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("profile.payment.recentTransactions")}
          </Text>

          <TouchableOpacity onPress={onViewAllTransactions} activeOpacity={0.7}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.sm,
                color: theme.colors.brand.primary,
                fontWeight: theme.typography.fontWeights.medium,
              }}
            >
              {t("common.viewAll")}
            </Text>
          </TouchableOpacity>
        </View>

        {recentTransactions.slice(0, 3).map((transaction, index) => (
          <View
            key={transaction.id}
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingVertical: theme.spacing.sm,
              borderBottomWidth:
                index === recentTransactions.slice(0, 3).length - 1 ? 0 : 1,
              borderBottomColor: theme.colors.border.secondary,
            }}
          >
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                flex: 1,
              }}
            >
              <View
                style={{
                  backgroundColor:
                    transaction.type === "payment"
                      ? theme.colors.status.error + "20"
                      : theme.colors.status.success + "20",
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing.xs,
                  marginRight: isRTL ? 0 : theme.spacing.md,
                  marginLeft: isRTL ? theme.spacing.md : 0,
                }}
              >
                <Ionicons
                  name={
                    transaction.type === "payment" ? "arrow-up" : "arrow-down"
                  }
                  size={16}
                  color={
                    transaction.type === "payment"
                      ? theme.colors.status.error
                      : theme.colors.status.success
                  }
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: theme.typography.fontSizes.sm,
                    fontWeight: theme.typography.fontWeights.medium,
                    color: theme.colors.text.primary,
                    textAlign: isRTL ? "right" : "left",
                  }}
                  numberOfLines={1}
                >
                  {transaction.venue}
                </Text>
                <Text
                  style={{
                    fontSize: theme.typography.fontSizes.xs,
                    color: theme.colors.text.secondary,
                    marginTop: theme.spacing.xs / 2,
                    textAlign: isRTL ? "right" : "left",
                  }}
                >
                  {formatDate(transaction.date)}
                </Text>
              </View>
            </View>

            <View style={{ alignItems: isRTL ? "flex-start" : "flex-end" }}>
              <Text
                style={{
                  fontSize: theme.typography.fontSizes.sm,
                  fontWeight: theme.typography.fontWeights.semibold,
                  color:
                    transaction.type === "payment"
                      ? theme.colors.text.primary
                      : theme.colors.status.success,
                }}
              >
                {transaction.type === "payment" ? "-" : "+"}
                {transaction.amount} {transaction.currency}
              </Text>
              <View
                style={{
                  backgroundColor: getStatusColor(transaction.status) + "20",
                  borderRadius: theme.borderRadius.sm,
                  paddingHorizontal: theme.spacing.xs / 2,
                  paddingVertical: 1,
                  marginTop: theme.spacing.xs / 2,
                }}
              >
                <Text
                  style={{
                    fontSize: theme.typography.fontSizes.xs,
                    color: getStatusColor(transaction.status),
                    fontWeight: theme.typography.fontWeights.medium,
                  }}
                >
                  {t(`profile.paymentStatus.${transaction.status}`)}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: theme.spacing.lg }} />
    </View>
  );
};
