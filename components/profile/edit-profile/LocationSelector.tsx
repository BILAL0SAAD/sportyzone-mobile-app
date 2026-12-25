import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { City, Country, State } from "country-state-city";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface LocationSelectorProps {
  label: string;
  value: string;
  onSelect: (location: string) => void;
  required?: boolean;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

const getCountryFlag = (countryCode: string): string => {
  const flagMap: { [key: string]: string } = {
    US: "🇺🇸",
    CA: "🇨🇦",
    GB: "🇬🇧",
    AU: "🇦🇺",
    DE: "🇩🇪",
    FR: "🇫🇷",
    IT: "🇮🇹",
    ES: "🇪🇸",
    NL: "🇳🇱",
    BE: "🇧🇪",
    SE: "🇸🇪",
    NO: "🇳🇴",
    DK: "🇩🇰",
    FI: "🇫🇮",
    CH: "🇨🇭",
    AT: "🇦🇹",
    PL: "🇵🇱",
    CZ: "🇨🇿",
    PT: "🇵🇹",
    GR: "🇬🇷",
    JP: "🇯🇵",
    KR: "🇰🇷",
    CN: "🇨🇳",
    IN: "🇮🇳",
    TH: "🇹🇭",
    SG: "🇸🇬",
    MY: "🇲🇾",
    ID: "🇮🇩",
    PH: "🇵🇭",
    VN: "🇻🇳",
    BR: "🇧🇷",
    AR: "🇦🇷",
    MX: "🇲🇽",
    CL: "🇨🇱",
    CO: "🇨🇴",
    ZA: "🇿🇦",
    NG: "🇳🇬",
    EG: "🇪🇬",
    MA: "🇲🇦",
    KE: "🇰🇪",
    RU: "🇷🇺",
    UA: "🇺🇦",
    TR: "🇹🇷",
    SA: "🇸🇦",
    AE: "🇦🇪",
    IL: "🇮🇱",
    IR: "🇮🇷",
    IQ: "🇮🇶",
    JO: "🇯🇴",
    LB: "🇱🇧",
    NZ: "🇳🇿",
    FJ: "🇫🇯",
    PG: "🇵🇬",
    NC: "🇳🇨",
    VU: "🇻🇺",
  };

  if (flagMap[countryCode]) {
    return flagMap[countryCode];
  }

  try {
    const codePoints = countryCode
      .toUpperCase()
      .split("")
      .map((char) => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  } catch {
    return "🌍";
  }
};

const getRegionalEmoji = (countryCode: string, stateName: string): string => {
  const regionalEmojis: { [key: string]: { [key: string]: string } } = {
    US: {
      California: "🌴",
      Florida: "🏖️",
      Texas: "🤠",
      "New York": "🗽",
      Alaska: "🐻",
      Hawaii: "🌺",
      Nevada: "🎰",
      Colorado: "🏔️",
      Montana: "🦬",
      Wyoming: "🐎",
    },
    CA: {
      "British Columbia": "🏔️",
      Alberta: "🦬",
      Ontario: "🍁",
      Quebec: "🍁",
      "Nova Scotia": "🦞",
      "Prince Edward Island": "🥔",
      "Newfoundland and Labrador": "🐋",
    },
    AU: {
      Queensland: "🐨",
      "New South Wales": "🏄‍♀️",
      Victoria: "🐧",
      "Western Australia": "🦘",
      "South Australia": "🍷",
      Tasmania: "😈",
      "Northern Territory": "🐊",
    },
    GB: {
      England: "🏰",
      Scotland: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
      Wales: "🐲",
      "Northern Ireland": "☘️",
    },
  };

  return regionalEmojis[countryCode]?.[stateName] || "📍";
};

const getCityEmoji = (cityName: string, countryCode: string): string => {
  const cityEmojis: { [key: string]: string } = {
    "New York": "🗽",
    "Los Angeles": "🌴",
    Chicago: "🏙️",
    Miami: "🏖️",
    "Las Vegas": "🎰",
    "San Francisco": "🌉",
    Seattle: "☕",
    Boston: "🦞",
    London: "🏰",
    Paris: "🗼",
    Rome: "🏛️",
    Barcelona: "🏖️",
    Amsterdam: "🚲",
    Berlin: "🍺",
    Munich: "🍺",
    Vienna: "🎼",
    Tokyo: "🏯",
    Kyoto: "⛩️",
    Osaka: "🍜",
    Beijing: "🏮",
    Shanghai: "🏙️",
    "Hong Kong": "🌃",
    Singapore: "🦁",
    Bangkok: "🛺",
    Mumbai: "🚂",
    Delhi: "🕌",
    Sydney: "🏄‍♀️",
    Melbourne: "☕",
    Toronto: "🍁",
    Vancouver: "🏔️",
    Montreal: "🍁",
    Dubai: "🏗️",
    Cairo: "🐪",
    "Cape Town": "🦁",
    "Rio de Janeiro": "🏖️",
    "São Paulo": "🏙️",
    "Mexico City": "🌮",
    "Buenos Aires": "💃",
    Moscow: "🏰",
    Istanbul: "🕌",
  };

  return cityEmojis[cityName] || "🏙️";
};

export const LocationSelector: React.FC<LocationSelectorProps> = ({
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
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [selectedState, setSelectedState] = useState<any>(null);
  const [step, setStep] = useState<"country" | "state" | "city">("country");

  const borderColor = error ? colors.status.error : colors.border.primary;

  const countries = Country.getAllCountries();
  const states = selectedCountry
    ? State.getStatesOfCountry(selectedCountry.isoCode)
    : [];
  const cities = selectedState
    ? City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode)
    : [];

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredStates = states.filter((state) =>
    state.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const resetModal = () => {
    setStep("country");
    setSelectedCountry(null);
    setSelectedState(null);
    setSearchQuery("");
  };

  const handleCountrySelect = (country: any) => {
    setSelectedCountry(country);
    setSearchQuery("");
    const countryStates = State.getStatesOfCountry(country.isoCode);
    if (countryStates.length > 0) {
      setStep("state");
    } else {
      setStep("city");
    }
  };

  const handleStateSelect = (state: any) => {
    setSelectedState(state);
    setSearchQuery("");
    setStep("city");
  };

  const handleCitySelect = (city: any) => {
    const locationString = selectedState
      ? `${city.name}, ${selectedState.name}, ${selectedCountry.name}`
      : `${city.name}, ${selectedCountry.name}`;
    onSelect(locationString);
    setIsModalVisible(false);
    resetModal();
  };

  const getTitle = () => {
    switch (step) {
      case "country":
        return t("profile.form.selectCountry", "Select Country");
      case "state":
        return t("profile.form.selectState", "Select State");
      case "city":
        return t("profile.form.selectCity", "Select City");
      default:
        return "";
    }
  };

  const getCurrentList = () => {
    switch (step) {
      case "country":
        return filteredCountries;
      case "state":
        return filteredStates;
      case "city":
        return filteredCities;
      default:
        return [];
    }
  };

  const getSelectedLocationDisplay = () => {
    if (!value) return t("profile.form.selectLocation", "Select your location");

    const parts = value.split(", ");
    if (parts.length >= 2) {
      const countryName = parts[parts.length - 1];
      const country = countries.find((c) => c.name === countryName);
      if (country) {
        const flag = getCountryFlag(country.isoCode);
        return `${flag} ${value}`;
      }
    }

    return `🌍 ${value}`;
  };

  const renderListItem = (item: any) => {
    const handlePress = () => {
      switch (step) {
        case "country":
          handleCountrySelect(item);
          break;
        case "state":
          handleStateSelect(item);
          break;
        case "city":
          handleCitySelect(item);
          break;
      }
    };

    let emoji = "";
    let name = item.name;

    if (step === "country") {
      emoji = getCountryFlag(item.isoCode);
    } else if (step === "state") {
      emoji = getRegionalEmoji(selectedCountry?.isoCode, item.name);
    } else if (step === "city") {
      emoji = getCityEmoji(item.name, selectedCountry?.isoCode);
    }

    return (
      <TouchableOpacity
        key={item.name}
        onPress={handlePress}
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: colors.border.secondary,
        }}
      >
        <Text style={{ fontSize: 24, marginRight: 12 }}>{emoji}</Text>
        <Text
          style={{
            fontSize: 18,
            color: colors.text.primary,
            flex: 1,
            fontWeight: "400",
          }}
        >
          {name}
        </Text>
        {step !== "city" && (
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.text.secondary}
          />
        )}
      </TouchableOpacity>
    );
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
          {getSelectedLocationDisplay()}
        </Text>
        <Ionicons name="chevron-down" size={20} color={colors.text.secondary} />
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
          {/* Header with breadcrumb */}
          <View
            style={{
              borderBottomWidth: 1,
              borderBottomColor: colors.border.primary,
            }}
          >
            {/* Navigation Header */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                padding: 16,
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  if (step === "country") {
                    setIsModalVisible(false);
                    resetModal();
                  } else if (step === "state") {
                    setStep("country");
                    setSelectedCountry(null);
                    setSearchQuery("");
                  } else if (step === "city") {
                    setStep(states.length > 0 ? "state" : "country");
                    if (states.length === 0) {
                      setSelectedCountry(null);
                    }
                    setSelectedState(null);
                    setSearchQuery("");
                  }
                }}
              >
                <Text style={{ fontSize: 18, color: colors.brand.primary }}>
                  {step === "country" ? t("common.cancel") : t("common.back")}
                </Text>
              </TouchableOpacity>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: colors.text.primary,
                }}
              >
                {getTitle()}
              </Text>
              <View style={{ width: 60 }} />
            </View>

            {/* Breadcrumb */}
            {(selectedCountry || selectedState) && (
              <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
                <Text style={{ fontSize: 14, color: colors.text.secondary }}>
                  {selectedCountry &&
                    `${getCountryFlag(selectedCountry.isoCode)} ${
                      selectedCountry.name
                    }`}
                  {selectedState &&
                    ` → ${getRegionalEmoji(
                      selectedCountry.isoCode,
                      selectedState.name
                    )} ${selectedState.name}`}
                </Text>
              </View>
            )}
          </View>

          {/* Search */}
          <View style={{ padding: 16 }}>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder={t("profile.form.search", "Search...")}
              placeholderTextColor={colors.text.placeholder}
              keyboardAppearance={isDark ? "dark" : "light"}
              style={{
                borderWidth: 1,
                borderColor: colors.border.primary,
                borderRadius: 8,
                padding: 12,
                backgroundColor: colors.background.secondary,
                color: colors.text.primary,
                fontSize: 16,
              }}
            />
          </View>

          {/* List */}
          <ScrollView style={{ flex: 1 }}>
            {getCurrentList().map(renderListItem)}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};
