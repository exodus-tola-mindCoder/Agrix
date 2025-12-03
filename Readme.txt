# Complete Guide to Expo and React Native Development

## Table of Contents
1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Project Structure](#project-structure)
4. [Core Concepts](#core-concepts)
5. [Navigation](#navigation)
6. [Styling](#styling)
7. [Components](#components)
8. [State Management](#state-management)
9. [Best Practices](#best-practices)
10. [Deployment](#deployment)

## Introduction 

React Native is a framework for building native mobile applications using JavaScript and React. Expo is a framework and platform built around React Native that helps you develop, build, and deploy mobile applications.

### Why Expo?
- Faster development
- No need for Xcode or Android Studio
- Built-in components and APIs
- Easy deployment
- Over-the-air updates
- Web support out of the box

## Getting Started

### Prerequisites
1. Node.js (LTS version)
2. npm or yarn
3. Expo Go app on your mobile device

### Setting Up Your Development Environment

```bash
# Install Expo CLI globally
npm install -g expo-cli

# Create a new project
npx create-expo-apccmdp MyApp --template tabs

# Navigate to project directory
cd MyApp

# Start the development server
npm run dev
```

## Project Structure

```
my-app/
├── app/                   # Routes and screens
│   ├── (tabs)/           # Tab-based navigation
│   ├── _layout.tsx       # Root layout
│   └── index.tsx         # Entry point
├── assets/               # Images, fonts, etc.
├── components/           # Reusable components
├── constants/            # App constants
├── hooks/                # Custom hooks
├── types/                # TypeScript types
└── utils/                # Helper functions
```

## Core Concepts

### Components
React Native provides core components that map to native UI elements:

```typescript
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CustomButton({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
  },
  text: {
    color: 'white',
    textAlign: 'center',
  },
});
```

### Hooks
Common React hooks in React Native:

```typescript
import { useState, useEffect } from 'react';

function useCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Similar to componentDidMount
    console.log('Component mounted');
    return () => {
      // Similar to componentWillUnmount
      console.log('Component will unmount');
    };
  }, []);

  return { count, setCount };
}
```

## Navigation

Expo Router provides file-based routing similar to Next.js:

```typescript
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Home, Settings } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <Settings color={color} />,
        }}
      />
    </Tabs>
  );
}
```

## Styling

React Native uses JavaScript objects for styling:

```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#333',
  },
});
```

### Flexbox Layout
React Native uses Flexbox for layout:

```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row', // 'column', 'row-reverse', 'column-reverse'
    justifyContent: 'center', // 'flex-start', 'flex-end', 'space-between'
    alignItems: 'center', // 'flex-start', 'flex-end', 'stretch'
  },
});
```

## Components

### Functional Components
```typescript
import { View, Text, StyleSheet } from 'react-native';

type CardProps = {
  title: string;
  description: string;
};

export default function Card({ title, description }: CardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
});
```

## State Management

### Local State
```typescript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <TouchableOpacity onPress={() => setCount(count + 1)}>
      <Text>Count: {count}</Text>
    </TouchableOpacity>
  );
}
```

### AsyncStorage
For persistent storage:

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const storeData = async (key: string, value: string) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.error('Error storing data:', error);
  }
};

const getData = async (key: string) => {
  try {
    return await AsyncStorage.getItem(key);
  } catch (error) {
    console.error('Error retrieving data:', error);
    return null;
  }
};
```

## Best Practices

1. **Performance**
   - Use `memo` for expensive components
   - Implement proper list rendering with `FlatList`
   - Optimize images
   - Use proper keyboard handling

2. **Error Handling**
```typescript
try {
  // Potentially failing operation
  await someAsyncOperation();
} catch (error) {
  // Handle error appropriately
  console.error('Operation failed:', error);
  // Show user-friendly error message
}
```

3. **Platform Specific Code**
```typescript
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  shadow: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
    },
    android: {
      elevation: 5,
    },
    default: {}, // web
  }),
});
```

## Deployment

### Expo Build
```bash
# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Build for web
npm run build:web
```

### Publishing Updates
```bash
expo publish
```

## Additional Resources

1. Official Documentation:
   - [Expo Documentation](https://docs.expo.dev)
   - [React Native Documentation](https://reactnative.dev)

2. Community:
   - [Expo Forums](https://forums.expo.dev)
   - [React Native Community](https://reactnative.dev/community)

3. Tools:
   - Expo Go app
   - React Native Debugger
   - VS Code with React Native tools

Remember to:
- Test on both iOS and Android
- Handle different screen sizes
- Implement proper error handling
- Follow platform-specific design guidelines
- Keep dependencies updated
- Write clean, maintainable code