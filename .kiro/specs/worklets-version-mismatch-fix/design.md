# Worklets Version Mismatch Bugfix Design

## Overview

The app is experiencing a WorkletsError during bundling that reports a version mismatch between the JavaScript part (0.7.4) and native part (0.5.1) of react-native-worklets. This prevents the app from running and makes the voice tab inaccessible. The root cause is that react-native-reanimated 4.1.6 depends on react-native-worklets as a peer dependency, and while npm installed version 0.7.4 of the JavaScript package, the native iOS/Android modules are still using version 0.5.1. The fix requires rebuilding the native modules to sync with the JavaScript version.

## Glossary

- **Bug_Condition (C)**: The condition where the JavaScript worklets version (0.7.4) does not match the native worklets version (0.5.1)
- **Property (P)**: The desired behavior where bundling completes successfully and the app runs without WorkletsError
- **Preservation**: All existing functionality (home tab, settings tab, tab navigation, VoiceButton animations, audio recording) must continue to work exactly as before
- **react-native-reanimated**: Animation library (v4.1.6) that depends on react-native-worklets for running animations on the native thread
- **react-native-worklets**: Internal dependency that enables JavaScript code to run on native threads for high-performance animations
- **VoiceButton**: Component in `components/VoiceButton.tsx` that uses reanimated for pulse and scale animations during voice recording
- **Native Modules**: Platform-specific (iOS/Android) compiled code that must be rebuilt when native dependencies change

## Bug Details

### Fault Condition

The bug manifests when the app attempts to bundle and the native worklets module version does not match the JavaScript worklets module version. The bundler detects this mismatch and throws a WorkletsError, preventing the app from starting.

**Formal Specification:**
```
FUNCTION isBugCondition(input)
  INPUT: input of type BundleAttempt
  OUTPUT: boolean
  
  RETURN input.jsWorkletsVersion != input.nativeWorkletsVersion
         AND input.jsWorkletsVersion == "0.7.4"
         AND input.nativeWorkletsVersion == "0.5.1"
         AND bundlingAttempted == true
END FUNCTION
```

### Examples

- **Bundle Attempt**: When running `expo start` or `npm start`, the bundler throws: "WorkletsError: Mismatch between JavaScript part and native part of Worklets (0.7.4 vs 0.5.1)" - Expected: Bundle completes successfully
- **Voice Tab Access**: When navigating to the voice tab, the screen fails to render due to bundling errors - Expected: Voice screen renders with VoiceButton component and animations
- **App Launch**: When attempting to launch the app on iOS or Android, the app crashes or fails to load - Expected: App launches successfully
- **Development Server**: When the metro bundler starts, it immediately reports the version mismatch error - Expected: Metro bundler starts without errors

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**
- Home tab must continue to render correctly with all existing functionality
- Settings tab must continue to render correctly with all existing functionality
- Tab navigation must continue to switch between tabs smoothly
- VoiceButton pulse and scale animations must continue to display correctly when recording
- Audio recording functionality must continue to record and process audio as expected
- All other reanimated animations throughout the app must continue to work

**Scope:**
All inputs that do NOT involve the bundling process or native module initialization should be completely unaffected by this fix. This includes:
- User interactions with existing UI components
- Navigation between screens
- Audio recording and playback
- Network requests and data fetching
- State management and data persistence

## Hypothesized Root Cause

Based on the bug description and dependency analysis, the most likely issues are:

1. **Stale Native Modules**: The native iOS/Android modules were built with react-native-worklets 0.5.1, but npm installed version 0.7.4 of the JavaScript package when react-native-reanimated was updated
   - iOS: Pods need to be reinstalled and rebuilt
   - Android: Gradle cache needs to be cleared and rebuilt

2. **Missing Native Rebuild**: After updating dependencies, the native modules were not rebuilt, leaving the old version (0.5.1) in place while the JavaScript side updated to 0.7.4

3. **Cache Issues**: Metro bundler cache or native build cache may contain references to the old version, preventing the new version from being properly linked

4. **Incomplete Dependency Installation**: The `npm install` or `yarn install` command may have updated package-lock.json but not triggered the necessary native module rebuild steps

## Correctness Properties

Property 1: Fault Condition - Bundling Succeeds Without Version Mismatch

_For any_ bundle attempt where the native modules have been properly rebuilt to match the JavaScript worklets version (0.7.4), the bundler SHALL complete successfully without throwing WorkletsError, allowing the app to run and the voice tab to be accessible.

**Validates: Requirements 2.1, 2.2, 2.3**

Property 2: Preservation - Existing Functionality Unchanged

_For any_ user interaction or app functionality that does NOT involve the bundling process or native module initialization, the fixed app SHALL produce exactly the same behavior as the original app, preserving all existing functionality including tab navigation, animations, and audio recording.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**

## Fix Implementation

### Changes Required

Assuming our root cause analysis is correct (stale native modules):

**File**: Native build artifacts and caches (iOS Pods, Android Gradle)

**Approach**: Rebuild native modules to sync with JavaScript dependencies

**Specific Changes**:
1. **Clear Metro Bundler Cache**: Remove cached bundle data that may reference old worklets version
   - Run: `npx expo start --clear` or `npx react-native start --reset-cache`
   - Deletes: `.expo/` cache directory and metro bundler cache

2. **iOS: Reinstall Pods**: Update and rebuild iOS native modules
   - Navigate to `ios/` directory (if it exists, or use Expo prebuild)
   - Run: `pod deintegrate && pod install` or `npx pod-install`
   - Rebuilds: All native iOS modules including react-native-worklets

3. **Android: Clean Gradle Build**: Clear and rebuild Android native modules
   - Navigate to `android/` directory (if it exists, or use Expo prebuild)
   - Run: `./gradlew clean` or `cd android && ./gradlew clean`
   - Deletes: Build artifacts and cached native modules

4. **Expo Prebuild (if using managed workflow)**: Regenerate native directories
   - Run: `npx expo prebuild --clean`
   - Regenerates: `ios/` and `android/` directories with correct native module versions

5. **Verify Installation**: Confirm worklets versions match
   - Check: `node_modules/react-native-worklets/package.json` shows version 0.7.4
   - Verify: Native build logs show worklets 0.7.4 being linked

## Testing Strategy

### Validation Approach

The testing strategy follows a two-phase approach: first, confirm the bug exists on the unfixed environment, then verify the fix resolves the version mismatch and preserves all existing functionality.

### Exploratory Fault Condition Checking

**Goal**: Surface counterexamples that demonstrate the bug BEFORE implementing the fix. Confirm the version mismatch error occurs during bundling.

**Test Plan**: Attempt to start the development server and bundle the app on the UNFIXED environment. Observe the WorkletsError and confirm the version numbers (0.7.4 vs 0.5.1).

**Test Cases**:
1. **Bundle Attempt Test**: Run `expo start` and observe WorkletsError (will fail on unfixed environment)
2. **Voice Tab Access Test**: Navigate to voice tab and observe bundling failure (will fail on unfixed environment)
3. **iOS Build Test**: Attempt to build for iOS and observe native module version mismatch (will fail on unfixed environment)
4. **Android Build Test**: Attempt to build for Android and observe native module version mismatch (will fail on unfixed environment)

**Expected Counterexamples**:
- WorkletsError: "Mismatch between JavaScript part and native part of Worklets (0.7.4 vs 0.5.1)"
- Possible causes: stale native modules, missing pod install, missing gradle clean, cached build artifacts

### Fix Checking

**Goal**: Verify that after rebuilding native modules, the bundler completes successfully without version mismatch errors.

**Pseudocode:**
```
FOR ALL bundleAttempt WHERE nativeModulesRebuilt(bundleAttempt) DO
  result := startBundler(bundleAttempt)
  ASSERT result.success == true
  ASSERT result.error == null
  ASSERT result.jsWorkletsVersion == result.nativeWorkletsVersion
END FOR
```

### Preservation Checking

**Goal**: Verify that after fixing the version mismatch, all existing app functionality continues to work exactly as before.

**Pseudocode:**
```
FOR ALL userInteraction WHERE NOT isBundlingProcess(userInteraction) DO
  ASSERT appBehavior_original(userInteraction) = appBehavior_fixed(userInteraction)
END FOR
```

**Testing Approach**: Property-based testing is recommended for preservation checking because:
- It generates many test cases automatically across different user interactions
- It catches edge cases that manual testing might miss (e.g., rapid tab switching, animation interruptions)
- It provides strong guarantees that behavior is unchanged for all non-bundling operations

**Test Plan**: Observe behavior on FIXED environment for all existing functionality, comparing against expected behavior from before the bug occurred.

**Test Cases**:
1. **Home Tab Preservation**: Navigate to home tab and verify all content renders correctly
2. **Settings Tab Preservation**: Navigate to settings tab and verify all content renders correctly
3. **Tab Navigation Preservation**: Switch between tabs multiple times and verify smooth transitions
4. **VoiceButton Animation Preservation**: Trigger voice recording and verify pulse/scale animations work correctly
5. **Audio Recording Preservation**: Record audio and verify recording and processing work as expected

### Unit Tests

- Test that bundler starts without throwing WorkletsError
- Test that voice tab renders successfully
- Test that VoiceButton component mounts without errors
- Test that reanimated animations initialize correctly

### Property-Based Tests

- Generate random navigation sequences and verify no bundling errors occur
- Generate random user interactions and verify all animations work correctly
- Test that rapid tab switching doesn't cause any worklets-related errors

### Integration Tests

- Test full app launch flow from start to voice tab access
- Test voice recording flow with animations from start to finish
- Test switching between all tabs and using voice recording in each context
- Test that app works correctly on both iOS and Android platforms
