import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { useLanguage } from "../../../../contexts/LanguageContext";
import { useTheme } from "../../../../hooks/useTheme";
import { AppDispatch, RootState } from "../../../../store";
import { sendPasswordReset } from "../../../../store/slices/authSlice";

export default function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme();

  const { loading, error } = useSelector((state: RootState) => state.auth);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const validateEmail = (email: string): boolean => {
    if (!email.trim()) {
      setEmailError("settings.validation.emailRequired");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("settings.validation.emailInvalid");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) {
      validateEmail(text);
    }
  };

  const handleSendReset = async () => {
    if (!validateEmail(email)) return;

    try {
      await dispatch(sendPasswordReset(email)).unwrap();

      Alert.alert(
        t("settings.account.password.reset.successTitle"),
        t("settings.account.password.reset.successMessage"),
        [
          {
            text: t("settings.account.password.reset.backToLogin"),
            onPress: () => router.replace("/profile/settings/change-password"),
          },
        ]
      );
    } catch (err) {
      // Error handled by Redux
    }
  };

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background.primary}
      />

      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.colors.background.primary,
        }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 18,
            backgroundColor: theme.colors.background.card,
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.border.primary,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: theme.colors.interactive.buttonBg,
              alignItems: "center",
              justifyContent: "center",
              marginRight: isRTL ? 0 : 16,
              marginLeft: isRTL ? 16 : 0,
            }}
          >
            <Ionicons
              name={isRTL ? "chevron-forward" : "chevron-back"}
              size={22}
              color={theme.colors.text.primary}
            />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                color: theme.colors.text.primary,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("settings.account.password.reset.title")}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: theme.colors.text.secondary,
                marginTop: 3,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("settings.account.password.reset.description")}
            </Text>
          </View>
        </View>

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingTop: 40,
              paddingBottom: 40,
            }}
            showsVerticalScrollIndicator={false}
          >
            {/* Info Card */}
            <View
              style={{
                backgroundColor: theme.colors.brand.primaryLight,
                borderRadius: 20,
                padding: 22,
                marginBottom: 32,
                borderWidth: 1,
                borderColor: theme.colors.brand.primary + "30",
              }}
            >
              <View
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    backgroundColor: theme.colors.brand.primary,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: isRTL ? 0 : 14,
                    marginLeft: isRTL ? 14 : 0,
                  }}
                >
                  <Ionicons name="mail" size={22} color="white" />
                </View>
                <Text
                  style={{
                    fontSize: 17,
                    fontWeight: "700",
                    color: theme.colors.text.primary,
                    textAlign: isRTL ? "right" : "left",
                  }}
                >
                  {t("settings.account.password.reset.infoTitle")}
                </Text>
              </View>
              <Text
                style={{
                  fontSize: 14,
                  color: theme.colors.text.secondary,
                  lineHeight: 22,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("settings.account.password.reset.infoDescription")}
              </Text>
            </View>

            {/* Email Input */}
            <View style={{ marginBottom: 24 }}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "600",
                  color: theme.colors.text.primary,
                  marginBottom: 10,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("settings.account.password.reset.emailLabel")}
              </Text>

              <View
                style={{
                  backgroundColor: theme.colors.background.card,
                  borderWidth: 2,
                  borderColor: emailError
                    ? theme.colors.status.error
                    : isFocused
                    ? theme.colors.brand.primary
                    : theme.colors.border.primary,
                  borderRadius: 16,
                  flexDirection: isRTL ? "row-reverse" : "row",
                  alignItems: "center",
                  paddingHorizontal: 18,
                  paddingVertical: 18,
                  minHeight: 60,
                }}
              >
                <View
                  style={{
                    width: 28,
                    height: 28,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: isRTL ? 0 : 14,
                    marginLeft: isRTL ? 14 : 0,
                    backgroundColor: isFocused
                      ? theme.colors.brand.primary + "20"
                      : theme.colors.interactive.buttonBg,
                    borderRadius: 14,
                  }}
                >
                  <Ionicons
                    name="mail"
                    size={18}
                    color={
                      isFocused
                        ? theme.colors.brand.primary
                        : theme.colors.text.secondary
                    }
                  />
                </View>

                <TextInput
                  style={{
                    flex: 1,
                    fontSize: 16,
                    color: theme.colors.text.primary,
                    fontWeight: "500",
                    textAlign: isRTL ? "right" : "left",
                  }}
                  value={email}
                  onChangeText={handleEmailChange}
                  placeholder={t(
                    "settings.account.password.reset.emailPlaceholder"
                  )}
                  placeholderTextColor={theme.colors.text.placeholder}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => {
                    setIsFocused(false);
                    validateEmail(email);
                  }}
                />
              </View>

              {/* Email Error */}
              {emailError && (
                <View
                  style={{
                    marginTop: 10,
                    padding: 14,
                    backgroundColor: theme.colors.status.error + "12",
                    borderRadius: 12,
                    borderLeftWidth: 4,
                    borderLeftColor: theme.colors.status.error,
                  }}
                >
                  <View
                    style={{
                      flexDirection: isRTL ? "row-reverse" : "row",
                      alignItems: "center",
                    }}
                  >
                    <Ionicons
                      name="alert-circle"
                      size={16}
                      color={theme.colors.status.error}
                      style={{
                        marginRight: isRTL ? 0 : 8,
                        marginLeft: isRTL ? 8 : 0,
                      }}
                    />
                    <Text
                      style={{
                        color: theme.colors.status.error,
                        fontSize: 14,
                        fontWeight: "500",
                        flex: 1,
                        textAlign: isRTL ? "right" : "left",
                      }}
                    >
                      {t(emailError)}
                    </Text>
                  </View>
                </View>
              )}
            </View>

            {/* Global Error */}
            {error && (
              <View
                style={{
                  backgroundColor: theme.colors.status.error + "15",
                  borderColor: theme.colors.status.error + "30",
                  borderWidth: 1,
                  padding: 18,
                  borderRadius: 16,
                  marginBottom: 24,
                  flexDirection: isRTL ? "row-reverse" : "row",
                  alignItems: "center",
                }}
              >
                <Ionicons
                  name="alert-circle"
                  size={22}
                  color={theme.colors.status.error}
                  style={{
                    marginRight: isRTL ? 0 : 14,
                    marginLeft: isRTL ? 14 : 0,
                  }}
                />
                <Text
                  style={{
                    fontSize: 15,
                    color: theme.colors.status.error,
                    fontWeight: "600",
                    flex: 1,
                    textAlign: isRTL ? "right" : "left",
                  }}
                >
                  {t(error)}
                </Text>
              </View>
            )}

            {/* Send Reset Button */}
            <TouchableOpacity
              onPress={handleSendReset}
              disabled={loading || !email || !!emailError}
              style={{
                backgroundColor: theme.colors.brand.primary,
                borderRadius: 16,
                padding: 20,
                alignItems: "center",
                justifyContent: "center",
                minHeight: 64,
                opacity: loading || !email || !!emailError ? 0.6 : 1,
                marginBottom: 24,
                shadowColor: theme.colors.brand.primary,
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.3,
                shadowRadius: 12,
                elevation: 6,
              }}
            >
              {loading ? (
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      borderWidth: 2,
                      borderColor: "white",
                      borderTopColor: "transparent",
                      marginRight: isRTL ? 0 : 12,
                      marginLeft: isRTL ? 12 : 0,
                    }}
                  />
                  <Text
                    style={{
                      color: "white",
                      fontSize: 17,
                      fontWeight: "700",
                    }}
                  >
                    {t("settings.account.password.reset.sending")}
                  </Text>
                </View>
              ) : (
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                  }}
                >
                  <Ionicons
                    name="mail"
                    size={22}
                    color="white"
                    style={{
                      marginRight: isRTL ? 0 : 10,
                      marginLeft: isRTL ? 10 : 0,
                    }}
                  />
                  <Text
                    style={{
                      color: "white",
                      fontSize: 17,
                      fontWeight: "700",
                    }}
                  >
                    {t("settings.account.password.reset.submit")}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            {/* Help Section */}
            <View
              style={{
                marginTop: 8,
                padding: 20,
                backgroundColor: theme.colors.background.card,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: theme.colors.border.primary,
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: theme.colors.text.primary,
                  marginBottom: 12,
                  textAlign: isRTL ? "right" : "center",
                }}
              >
                {t("settings.account.password.reset.helpTitle")}
              </Text>

              <Text
                style={{
                  fontSize: 14,
                  color: theme.colors.text.secondary,
                  textAlign: isRTL ? "right" : "center",
                  lineHeight: 20,
                  marginBottom: 16,
                }}
              >
                {t("settings.account.password.reset.helpDescription")}
              </Text>

              <TouchableOpacity
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: 12,
                  backgroundColor: theme.colors.brand.primary + "10",
                  borderRadius: 10,
                }}
              >
                <Ionicons
                  name="help-circle"
                  size={16}
                  color={theme.colors.brand.primary}
                  style={{
                    marginRight: isRTL ? 0 : 6,
                    marginLeft: isRTL ? 6 : 0,
                  }}
                />
                <Text
                  style={{
                    fontSize: 14,
                    color: theme.colors.brand.primary,
                    fontWeight: "600",
                  }}
                >
                  {t("settings.account.password.reset.contactSupport")}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}
