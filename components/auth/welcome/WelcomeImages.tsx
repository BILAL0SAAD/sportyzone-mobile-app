import React from "react";
import { Image, StyleSheet, View, useWindowDimensions } from "react-native";

export default function WelcomeImages() {
  const { width, height } = useWindowDimensions();

  return (
    <View style={[styles.imageContainer, { height: height * 0.6 }]}>
      <Image
        source={require("../../../assets/images/hero1.jpg")}
        style={[
          styles.image,
          {
            top: height * 0.15,
            left: width * 0.15,
            width: width * 0.25,
            height: width * 0.25,
            transform: [{ rotate: "-15deg" }],
          },
        ]}
      />
      <Image
        source={require("../../../assets/images/hero3.jpg")}
        style={[
          styles.image,
          {
            top: height * 0.09,
            left: width * 0.59,
            width: width * 0.25,
            height: width * 0.25,
            transform: [{ rotate: "-9deg" }],
          },
        ]}
      />
      <Image
        source={require("../../../assets/images/hero4.jpg")}
        style={[
          styles.image,
          {
            top: height * 0.34,
            left: -width * 0.0001,
            width: width * 0.25,
            height: width * 0.25,
            transform: [{ rotate: "15deg" }],
          },
        ]}
      />
      <Image
        source={require("../../../assets/images/hero2.jpg")}
        style={[
          styles.image,
          {
            top: height * 0.25,
            left: width * 0.39,
            width: width * 0.5,
            height: width * 0.5,
            transform: [{ rotate: "-15deg" }],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    position: "absolute",
    top: 0,
    width: "100%",
    zIndex: 0,
  },
  image: {
    position: "absolute",
    borderRadius: 20,
  },
});
