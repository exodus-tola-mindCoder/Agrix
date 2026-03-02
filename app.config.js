export default {
  expo: {
    name: "agrix-mobile",
    slug: "agrix-mobile",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/icon.png",
    userInterfaceStyle: "dark",
    newArchEnabled: false,
    scheme: "agrixmobile",
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.agrix.mobile",
      infoPlist: {
        NSMicrophoneUsageDescription:
          "Allow $(PRODUCT_NAME) to access your microphone.",
        NSAppTransportSecurity: {
          NSAllowsArbitraryLoads: true,
          NSExceptionDomains: {
            "api.addis-ai.com": {
              NSExceptionAllowsInsecureHTTPLoads: true,
              NSIncludesSubdomains: true,
            },
            "api.addisassistant.com": {
              NSExceptionAllowsInsecureHTTPLoads: true,
              NSIncludesSubdomains: true,
            },
          },
        },
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/images/adaptive-icon.png",
        backgroundColor: "#ffffff",
      },
      package: "com.agrix.mobile",
      permissions: [
        "android.permission.RECORD_AUDIO",
        "android.permission.INTERNET",
        "android.permission.ACCESS_NETWORK_STATE",
      ],
      networkSecurityConfig: {
        cleartextTrafficPermitted: true,
        securityConfig: {
          domainConfigs: [
            {
              domains: ["api.addis-ai.com", "api.addisassistant.com"],
              cleartextPermitted: true,
            },
          ],
        },
      },
      edgeToEdgeEnabled: true,
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/favicon.png",
    },
    extra: {
      addisApiKey:
        "sk_069b903a-6124-4dc9-a8ee-81ee63464d94_dfd0447f8da79dd99cd579a878a077d91856c4425d5e8e1954fa3ed06c2b5b14",
      eas: {
        projectId: "your-eas-project-id",
      },
    },
    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash-icon.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#ffffff",
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
  },
};
