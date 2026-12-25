import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Notification {
  id: string;
  type: "booking" | "team" | "system" | "match";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function NotificationsScreen() {
  const router = useRouter();
  const notifications: Notification[] = [
    {
      id: "1",
      type: "booking",
      title: "Booking Confirmed",
      message: "Your booking for Sports City Field 1 is confirmed for tomorrow at 5 PM",
      time: "2 min ago",
      read: false,
    },
    {
      id: "2",
      type: "team",
      title: "Team Request",
      message: "John Doe wants to join your team",
      time: "1 hour ago",
      read: false,
    },
    {
      id: "3",
      type: "match",
      title: "Match Invitation",
      message: "Team Eagles invited you for a friendly match",
      time: "2 hours ago",
      read: true,
    },
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "booking":
        return "calendar";
      case "team":
        return "people";
      case "system":
        return "information-circle";
      case "match":
        return "football";
      default:
        return "notifications";
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      className={`p-4 mb-2 rounded-xl flex-row items-start ${
        item.read ? "bg-gray-50" : "bg-green-50"
      }`}
    >
      <View
        className={`w-10 h-10 rounded-full items-center justify-center ${
          item.read ? "bg-gray-200" : "bg-green-200"
        }`}
      >
        <Ionicons
          name={getNotificationIcon(item.type)}
          size={20}
          color={item.read ? "#4B5563" : "#05a759"}
        />
      </View>
      
      <View className="flex-1 ml-3">
        <View className="flex-row items-center justify-between">
          <Text className="text-base font-semibold text-gray-900">
            {item.title}
          </Text>
          <Text className="text-sm text-gray-500">{item.time}</Text>
        </View>
        <Text className="text-gray-600 mt-1">{item.message}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#374151" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-900">Notifications</Text>
        <TouchableOpacity>
          <Text className="text-sm font-medium text-green-600">Mark all read</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifications}
        renderItem={renderNotification}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}