import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FieldsScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSport, setSelectedSport] = useState<string | null>(null);

  const sports = [
    { id: "football", name: "Football", icon: "football" },
    { id: "basketball", name: "Basketball", icon: "basketball" },
    { id: "tennis", name: "Tennis", icon: "tennisball" },
    { id: "volleyball", name: "Volleyball", icon: "volleyball" },
  ];

  const fields = [
    {
      id: "1",
      name: "Sports City Field 1",
      sport: "football",
      price: "$50/hour",
      rating: 4.8,
      image: "https://example.com/field1.jpg",
      amenities: ["Lighting", "Showers", "Parking"],
    },
    // Add more fields...
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-4">
        {/* Search Bar */}
        <View className="mt-4 mb-6">
          <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-2">
            <Ionicons name="search" size={20} color="#6B7280" />
            <TextInput
              className="flex-1 ml-2 text-base"
              placeholder="Search fields..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Sport Filter */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={sports}
          className="mb-6"
          renderItem={({ item }) => (
            <TouchableOpacity
              className={`mr-4 px-4 py-2 rounded-full flex-row items-center ${
                selectedSport === item.id ? "bg-green-500" : "bg-gray-100"
              }`}
              onPress={() => setSelectedSport(item.id)}
            >
              <Ionicons
                name={item.icon as any}
                size={16}
                color={selectedSport === item.id ? "#FFFFFF" : "#374151"}
              />
              <Text
                className={`ml-2 font-medium ${
                  selectedSport === item.id ? "text-white" : "text-gray-700"
                }`}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />

        {/* Fields List */}
        <FlatList
          data={fields}
          className="flex-1"
          renderItem={({ item }) => (
            <TouchableOpacity className="mb-4 bg-white rounded-xl overflow-hidden shadow">
              <Image
                source={{ uri: item.image }}
                className="w-full h-48"
                resizeMode="cover"
              />
              <View className="p-4">
                <Text className="text-lg font-bold text-gray-800">
                  {item.name}
                </Text>
                <View className="flex-row items-center justify-between mt-2">
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={16} color="#FCD34D" />
                    <Text className="ml-1 text-gray-600">{item.rating}</Text>
                  </View>
                  <Text className="font-bold text-green-500">{item.price}</Text>
                </View>
                <View className="flex-row mt-3">
                  {item.amenities.map((amenity, index) => (
                    <View
                      key={index}
                      className="bg-gray-100 px-3 py-1 rounded-full mr-2"
                    >
                      <Text className="text-xs text-gray-600">{amenity}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}