// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const defaultConfig = getDefaultConfig(__dirname);

// Add 'cjs' to the resolver extensions
defaultConfig.resolver.sourceExts.push("cjs");

defaultConfig.resolver.unstable_enablePackageExports = false;
// If you encounter issues with package exports (e.g., Firebase, React Navigation),
// you might need to disable unstable_enablePackageExports.
// This is often a temporary fix and might not be needed with newer Expo/Metro versions.
// However, given the "exports resolution conflict" error, it's worth trying.
// config.resolver.unstable_enablePackageExports = false; // Uncomment if needed

module.exports = withNativeWind(defaultConfig, { input: "./app/global.css" });
