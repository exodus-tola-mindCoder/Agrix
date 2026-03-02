# Implementation Plan

- [x] 1. Write bug condition exploration test
  - **Property 1: Fault Condition** - Bundling Succeeds Without Version Mismatch
  - **CRITICAL**: This test MUST FAIL on unfixed code - failure confirms the bug exists
  - **DO NOT attempt to fix the test or the code when it fails**
  - **NOTE**: This test encodes the expected behavior - it will validate the fix when it passes after implementation
  - **GOAL**: Surface counterexamples that demonstrate the version mismatch bug exists
  - **Scoped PBT Approach**: Scope the property to concrete failing case - bundle attempt with mismatched versions (JS: 0.7.4, Native: 0.5.1)
  - Test that bundling attempts fail with WorkletsError when jsWorkletsVersion (0.7.4) != nativeWorkletsVersion (0.5.1)
  - Run `expo start` or `npm start` and capture the WorkletsError
  - The test assertions should verify: bundler throws error AND error message contains "Mismatch between JavaScript part and native part of Worklets (0.7.4 vs 0.5.1)"
  - Run test on UNFIXED code
  - **EXPECTED OUTCOME**: Test FAILS (this is correct - it proves the bug exists)
  - Document counterexamples found (e.g., "expo start throws WorkletsError with version mismatch 0.7.4 vs 0.5.1")
  - Mark task complete when test is written, run, and failure is documented
  - _Requirements: 2.1, 2.2, 2.3_

- [x] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Existing Functionality Unchanged
  - **IMPORTANT**: Follow observation-first methodology
  - Observe behavior on UNFIXED code for non-bundling functionality (if app can run in any capacity)
  - Write property-based tests capturing observed behavior patterns for:
    - Home tab rendering and functionality
    - Settings tab rendering and functionality
    - Tab navigation between screens
    - VoiceButton animations (pulse and scale during recording)
    - Audio recording and processing functionality
  - Property-based testing generates many test cases for stronger guarantees (e.g., random navigation sequences, rapid tab switching)
  - Run tests on UNFIXED code (may need to test on a working version before the bug was introduced, or skip if app is completely non-functional)
  - **EXPECTED OUTCOME**: Tests PASS (this confirms baseline behavior to preserve)
  - Mark task complete when tests are written, run, and passing on unfixed code
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 3. Fix for worklets version mismatch

  - [x] 3.1 Clear Metro Bundler Cache
    - Run `npx expo start --clear` or `npx react-native start --reset-cache`
    - Delete `.expo/` cache directory if it exists
    - Verify metro bundler cache is cleared
    - _Bug_Condition: isBugCondition(input) where input.jsWorkletsVersion (0.7.4) != input.nativeWorkletsVersion (0.5.1)_
    - _Expected_Behavior: Bundler completes successfully without WorkletsError, versions match_
    - _Preservation: All existing functionality (tabs, navigation, animations, audio) continues to work_
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5_

  - [x] 3.2 Rebuild iOS Native Modules
    - If using Expo managed workflow, run `npx expo prebuild --clean` to regenerate ios/ directory
    - If ios/ directory exists, navigate to it and run `pod deintegrate && pod install` or `npx pod-install`
    - Verify iOS native modules are rebuilt with react-native-worklets 0.7.4
    - Check build logs to confirm worklets version 0.7.4 is being linked
    - _Bug_Condition: isBugCondition(input) where input.jsWorkletsVersion (0.7.4) != input.nativeWorkletsVersion (0.5.1)_
    - _Expected_Behavior: Native iOS modules match JavaScript version (0.7.4)_
    - _Preservation: All existing functionality continues to work_
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5_

  - [x] 3.3 Rebuild Android Native Modules
    - If using Expo managed workflow, run `npx expo prebuild --clean` to regenerate android/ directory
    - If android/ directory exists, navigate to it and run `./gradlew clean`
    - Verify Android native modules are rebuilt with react-native-worklets 0.7.4
    - Check build logs to confirm worklets version 0.7.4 is being linked
    - _Bug_Condition: isBugCondition(input) where input.jsWorkletsVersion (0.7.4) != input.nativeWorkletsVersion (0.5.1)_
    - _Expected_Behavior: Native Android modules match JavaScript version (0.7.4)_
    - _Preservation: All existing functionality continues to work_
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5_

  - [~] 3.4 Verify worklets version consistency
    - Check `node_modules/react-native-worklets/package.json` shows version 0.7.4
    - Verify native build logs show worklets 0.7.4 being linked for both iOS and Android
    - Confirm no version mismatch warnings in build output
    - _Bug_Condition: isBugCondition(input) where input.jsWorkletsVersion (0.7.4) != input.nativeWorkletsVersion (0.5.1)_
    - _Expected_Behavior: JavaScript and native versions both show 0.7.4_
    - _Preservation: All existing functionality continues to work_
    - _Requirements: 2.1, 2.2, 2.3_

  - [~] 3.5 Verify bug condition exploration test now passes
    - **Property 1: Expected Behavior** - Bundling Succeeds Without Version Mismatch
    - **IMPORTANT**: Re-run the SAME test from task 1 - do NOT write a new test
    - The test from task 1 encodes the expected behavior
    - When this test passes, it confirms the expected behavior is satisfied
    - Run bug condition exploration test from step 1
    - **EXPECTED OUTCOME**: Test PASSES (confirms bug is fixed)
    - Verify bundler starts successfully without WorkletsError
    - Verify voice tab is accessible and renders correctly
    - _Requirements: 2.1, 2.2, 2.3_

  - [~] 3.6 Verify preservation tests still pass
    - **Property 2: Preservation** - Existing Functionality Unchanged
    - **IMPORTANT**: Re-run the SAME tests from task 2 - do NOT write new tests
    - Run preservation property tests from step 2
    - **EXPECTED OUTCOME**: Tests PASS (confirms no regressions)
    - Confirm all tests still pass after fix:
      - Home tab renders correctly
      - Settings tab renders correctly
      - Tab navigation works smoothly
      - VoiceButton animations work correctly
      - Audio recording functionality works as expected
    - Verify no regressions in existing functionality

- [~] 4. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise
  - Verify bundler starts without WorkletsError
  - Verify voice tab is accessible
  - Verify all existing functionality is preserved
  - Confirm app runs successfully on both iOS and Android (if applicable)
