export default {
  expo: {
    name: 'agrix-mobile',
    slug: 'agrix-mobile',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'dark',
    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#000000'
    },
    assetBundlePatterns: [
      '**/*'
    ],
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.agrix.mobile',
      infoPlist: {
        NSMicrophoneUsageDescription: 'Allow $(PRODUCT_NAME) to access your microphone.',
        NSAppTransportSecurity: {
          NSAllowsArbitraryLoads: true,
          NSExceptionDomains: {
            'api.addis-ai.com': {
              NSExceptionAllowsInsecureHTTPLoads: true,
              NSIncludesSubdomains: true
            },
            'api.addisassistant.com': {
              NSExceptionAllowsInsecureHTTPLoads: true,
              NSIncludesSubdomains: true
            }
          }
        }
      }
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#ffffff'
      },
      package: 'com.agrix.mobile',
      permissions: [
        'android.permission.RECORD_AUDIO',
        'android.permission.INTERNET',
        'android.permission.ACCESS_NETWORK_STATE'
      ],
      networkSecurityConfig: {
        cleartextTrafficPermitted: true,
        securityConfig: {
          domainConfigs: [
            {                       
              domains: ['api.addis-ai.com', 'api.addisassistant.com'],
              cleartextPermitted: true
            }
          ]
        }
      }
    },
    web: {
      favicon: './assets/favicon.png'
    },
    scheme: 'agrix',
    extra: {
      addisApiKey: 'sk_069b903a-6124-4dc9-a8ee-81ee63464d94_dfd0447f8da79dd99cd579a878a077d91856c4425d5e8e1954fa3ed06c2b5b14'
    },
    plugins: [
      [
        'expo-av', // The comma was missing here
        {
          microphonePermission: 'Allow $(PRODUCT_NAME) to access your microphone.'
        }
      ]
    ]
  }
};
