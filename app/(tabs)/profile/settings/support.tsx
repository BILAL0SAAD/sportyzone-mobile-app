import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Linking,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// FAQ Item Component
const FAQItem = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  return (
    <TouchableOpacity
      onPress={() => setExpanded(!expanded)}
      style={{
        backgroundColor: colors.background.secondary,
        borderRadius: 12,
        marginBottom: 8,
        overflow: "hidden",
      }}
      activeOpacity={0.7}
    >
      <View
        style={{
          padding: 16,
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            flex: 1,
            fontSize: 16,
            fontWeight: "600",
            color: colors.text.primary,
            marginRight: isRTL ? 0 : 12,
            marginLeft: isRTL ? 12 : 0,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {question}
        </Text>
        <Ionicons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={20}
          color={colors.text.tertiary}
        />
      </View>

      {expanded && (
        <View
          style={{
            paddingHorizontal: 16,
            paddingBottom: 16,
            borderTopWidth: 1,
            borderTopColor: colors.border.secondary,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: colors.text.secondary,
              lineHeight: 20,
              marginTop: 12,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {answer}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

// Support Option Component
const SupportOption = ({
  title,
  description,
  icon,
  onPress,
  color,
}: {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  color?: string;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();
  const optionColor = color || colors.brand.primary;

  return (
    <TouchableOpacity
      onPress={onPress}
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
          width: 48,
          height: 48,
          borderRadius: 12,
          backgroundColor: optionColor + "15",
          alignItems: "center",
          justifyContent: "center",
          marginRight: isRTL ? 0 : 16,
          marginLeft: isRTL ? 16 : 0,
        }}
      >
        <Ionicons name={icon} size={24} color={optionColor} />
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
          {title}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: colors.text.secondary,
            lineHeight: 18,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {description}
        </Text>
      </View>

      <Ionicons
        name={isRTL ? "chevron-back" : "chevron-forward"}
        size={20}
        color={colors.text.tertiary}
      />
    </TouchableOpacity>
  );
};

export default function HelpSupportScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [searchQuery, setText] = useState("");

  const faqs = [
    {
      question: t("settings.help.faqs.bookVenue.question"),
      answer: t("settings.help.faqs.bookVenue.answer"),
    },
    {
      question: t("settings.help.faqs.cancelBooking.question"),
      answer: t("settings.help.faqs.cancelBooking.answer"),
    },
    {
      question: t("settings.help.faqs.changePassword.question"),
      answer: t("settings.help.faqs.changePassword.answer"),
    },
    {
      question: t("settings.help.faqs.paymentMethods.question"),
      answer: t("settings.help.faqs.paymentMethods.answer"),
    },
    {
      question: t("settings.help.faqs.reportIssue.question"),
      answer: t("settings.help.faqs.reportIssue.answer"),
    },
  ];

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEmailSupport = async () => {
    const email = "support@sportyzone.com";
    const subject = t("settings.help.supportOptions.email.subject");
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}`;

    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert(t("settings.actions.error"), t("settings.help.errors.email"));
    }
  };

  const handlePhoneSupport = async () => {
    const phoneNumber =
      Platform.OS === "ios" ? "tel:+1234567890" : "tel:+1234567890";

    try {
      await Linking.openURL(phoneNumber);
    } catch (error) {
      Alert.alert(t("settings.actions.error"), t("settings.help.errors.phone"));
    }
  };

  const handleLiveChat = () => {
    Alert.alert(
      t("settings.help.supportOptions.liveChat.title"),
      t("settings.help.supportOptions.liveChat.message"),
      [
        { text: t("settings.actions.cancel"), style: "cancel" },
        {
          text: t("settings.help.supportOptions.liveChat.start"),
          onPress: () => {},
        },
      ]
    );
  };

  const handleReportBug = () => {
    router.push("/support/report-bug");
  };

  const handleBack = () => {
    router.back();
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
          {t("settings.help.title")}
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
        {/* Search Bar */}
        <View
          style={{
            backgroundColor: colors.background.secondary,
            borderRadius: 12,
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            paddingHorizontal: 16,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: colors.border.primary,
          }}
        >
          <Ionicons
            name="search"
            size={20}
            color={colors.text.tertiary}
            style={{ marginRight: isRTL ? 0 : 12, marginLeft: isRTL ? 12 : 0 }}
          />
          <TextInput
            value={searchQuery}
            onChangeText={setText}
            placeholder={t("settings.help.searchPlaceholder")}
            placeholderTextColor={colors.text.placeholder}
            style={{
              flex: 1,
              paddingVertical: 16,
              fontSize: 16,
              color: colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          />
        </View>

        {/* Contact Support Options */}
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
          {t("settings.help.supportOptions.title")}
        </Text>

        <SupportOption
          title={t("settings.help.supportOptions.liveChat.title")}
          description={t("settings.help.supportOptions.liveChat.description")}
          icon="chatbubble-ellipses"
          onPress={handleLiveChat}
          color={colors.status.success}
        />

        <SupportOption
          title={t("settings.help.supportOptions.email.title")}
          description={t("settings.help.supportOptions.email.description")}
          icon="mail"
          onPress={handleEmailSupport}
        />

        <SupportOption
          title={t("settings.help.supportOptions.phone.title")}
          description={t("settings.help.supportOptions.phone.description")}
          icon="call"
          onPress={handlePhoneSupport}
          color={colors.status.warning}
        />

        <SupportOption
          title={t("settings.help.supportOptions.bug.title")}
          description={t("settings.help.supportOptions.bug.description")}
          icon="bug"
          onPress={handleReportBug}
          color={colors.status.error}
        />

        {/* FAQ Section */}
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: colors.text.primary,
            marginBottom: 16,
            marginTop: 32,
            marginLeft: isRTL ? 0 : 4,
            marginRight: isRTL ? 4 : 0,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {t("settings.help.faqs.title")}
        </Text>

        {filteredFAQs.length > 0 ? (
          filteredFAQs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))
        ) : (
          <View
            style={{
              alignItems: "center",
              padding: 40,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: colors.text.secondary,
                textAlign: isRTL ? "right" : "center",
              }}
            >
              {t("settings.help.faqs.empty")}
            </Text>
          </View>
        )}

        {/* Additional Resources */}
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: colors.text.primary,
            marginBottom: 16,
            marginTop: 32,
            marginLeft: isRTL ? 0 : 4,
            marginRight: isRTL ? 4 : 0,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {t("settings.help.resources.title")}
        </Text>

        <SupportOption
          title={t("settings.help.resources.userGuide.title")}
          description={t("settings.help.resources.userGuide.description")}
          icon="book"
          onPress={() => router.push("/support/user-guide")}
        />

        <SupportOption
          title={t("settings.help.resources.terms.title")}
          description={t("settings.help.resources.terms.description")}
          icon="document-text"
          onPress={() => router.push("/legal/terms")}
        />

        <SupportOption
          title={t("settings.help.resources.privacy.title")}
          description={t("settings.help.resources.privacy.description")}
          icon="shield-checkmark"
          onPress={() => router.push("/legal/privacy")}
        />

        {/* Contact Info */}
        <View
          style={{
            backgroundColor: colors.background.secondary,
            borderRadius: 16,
            padding: 20,
            marginTop: 24,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: colors.text.primary,
              marginBottom: 8,
              textAlign: isRTL ? "right" : "center",
            }}
          >
            {t("settings.help.contact.title")}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: colors.text.secondary,
              textAlign: isRTL ? "right" : "center",
              lineHeight: 20,
            }}
          >
            {t("settings.help.contact.description")}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
