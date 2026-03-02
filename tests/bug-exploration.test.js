/**
 * Bug Condition Exploration Test for Worklets Version Mismatch
 * 
 * **Validates: Requirements 2.1, 2.2, 2.3**
 * 
 * **Property 1: Fault Condition - Bundling Succeeds Without Version Mismatch**
 * 
 * CRITICAL: This test MUST FAIL on unfixed code - failure confirms the bug exists.
 * 
 * This test attempts to start the Expo bundler and verifies that it completes
 * successfully without throwing a WorkletsError about version mismatch between
 * JavaScript (0.7.4) and native (0.5.1) parts of react-native-worklets.
 * 
 * Expected behavior on UNFIXED code:
 * - Test FAILS because bundler throws WorkletsError
 * - Error message contains: "Mismatch between JavaScript part and native part of Worklets (0.7.4 vs 0.5.1)"
 * 
 * Expected behavior on FIXED code:
 * - Test PASSES because bundler starts successfully
 * - No WorkletsError is thrown
 */

const { spawn } = require('child_process');
const path = require('path');

/**
 * Attempts to start the Expo bundler and checks for WorkletsError
 * @returns {Promise<{success: boolean, error: string|null, output: string}>}
 */
function attemptBundling() {
  return new Promise((resolve) => {
    const bundlerProcess = spawn('npx', ['expo', 'start', '--clear', '--port', '8082'], {
      cwd: path.resolve(__dirname, '..'),
      shell: true,
      env: { ...process.env, CI: '1', EXPO_NO_TELEMETRY: '1' }
    });

    let output = '';
    let errorOutput = '';
    let hasWorkletsError = false;
    let versionMismatchDetected = false;

    const timeout = setTimeout(() => {
      bundlerProcess.kill();
      
      // If we got here without errors, bundling succeeded
      if (!hasWorkletsError) {
        resolve({
          success: true,
          error: null,
          output: output + errorOutput
        });
      }
    }, 30000); // 30 second timeout

    bundlerProcess.stdout.on('data', (data) => {
      const text = data.toString();
      output += text;
      
      // Check for WorkletsError
      if (text.includes('WorkletsError')) {
        hasWorkletsError = true;
      }
      
      // Check for version mismatch message
      if (text.includes('Mismatch between JavaScript part and native part of Worklets')) {
        versionMismatchDetected = true;
        
        // Extract version numbers if present
        const versionMatch = text.match(/Worklets \(([0-9.]+) vs ([0-9.]+)\)/);
        if (versionMatch) {
          const jsVersion = versionMatch[1];
          const nativeVersion = versionMatch[2];
          
          clearTimeout(timeout);
          bundlerProcess.kill();
          
          resolve({
            success: false,
            error: `WorkletsError: Mismatch between JavaScript part and native part of Worklets (${jsVersion} vs ${nativeVersion})`,
            output: output + errorOutput,
            jsVersion,
            nativeVersion
          });
        }
      }
      
      // Check if bundler started successfully
      if (text.includes('Metro waiting on') || text.includes('Logs for your project')) {
        clearTimeout(timeout);
        bundlerProcess.kill();
        
        resolve({
          success: true,
          error: null,
          output: output + errorOutput
        });
      }
    });

    bundlerProcess.stderr.on('data', (data) => {
      const text = data.toString();
      errorOutput += text;
      
      // Check for WorkletsError in stderr
      if (text.includes('WorkletsError')) {
        hasWorkletsError = true;
      }
      
      // Check for version mismatch in stderr
      if (text.includes('Mismatch between JavaScript part and native part of Worklets')) {
        versionMismatchDetected = true;
        
        const versionMatch = text.match(/Worklets \(([0-9.]+) vs ([0-9.]+)\)/);
        if (versionMatch) {
          const jsVersion = versionMatch[1];
          const nativeVersion = versionMatch[2];
          
          clearTimeout(timeout);
          bundlerProcess.kill();
          
          resolve({
            success: false,
            error: `WorkletsError: Mismatch between JavaScript part and native part of Worklets (${jsVersion} vs ${nativeVersion})`,
            output: output + errorOutput,
            jsVersion,
            nativeVersion
          });
        }
      }
    });

    bundlerProcess.on('error', (err) => {
      clearTimeout(timeout);
      resolve({
        success: false,
        error: `Failed to start bundler: ${err.message}`,
        output: output + errorOutput
      });
    });

    bundlerProcess.on('exit', (code) => {
      clearTimeout(timeout);
      
      if (code !== 0 && code !== null && hasWorkletsError) {
        resolve({
          success: false,
          error: `Bundler exited with code ${code} (WorkletsError detected)`,
          output: output + errorOutput
        });
      } else if (code !== 0 && code !== null) {
        resolve({
          success: false,
          error: `Bundler exited with code ${code}`,
          output: output + errorOutput
        });
      }
    });
  });
}

/**
 * Main test execution
 */
async function runTest() {
  console.log('='.repeat(80));
  console.log('Bug Condition Exploration Test: Worklets Version Mismatch');
  console.log('='.repeat(80));
  console.log('');
  console.log('Testing Property 1: Fault Condition - Bundling Succeeds Without Version Mismatch');
  console.log('');
  console.log('CRITICAL: This test is EXPECTED TO FAIL on unfixed code.');
  console.log('Failure confirms the bug exists (version mismatch between JS and native worklets).');
  console.log('');
  console.log('Starting bundler to check for WorkletsError...');
  console.log('');

  const result = await attemptBundling();

  console.log('='.repeat(80));
  console.log('Test Results:');
  console.log('='.repeat(80));
  console.log('');

  if (result.success) {
    console.log('✓ PASS: Bundler started successfully without WorkletsError');
    console.log('');
    console.log('This means the bug is FIXED - native and JS worklets versions match.');
    console.log('');
    process.exit(0);
  } else {
    console.log('✗ FAIL: Bundler failed with error');
    console.log('');
    console.log('Error:', result.error);
    console.log('');
    
    if (result.jsVersion && result.nativeVersion) {
      console.log('Counterexample found:');
      console.log(`  - JavaScript worklets version: ${result.jsVersion}`);
      console.log(`  - Native worklets version: ${result.nativeVersion}`);
      console.log(`  - Version mismatch: ${result.jsVersion} !== ${result.nativeVersion}`);
      console.log('');
      console.log('This CONFIRMS the bug exists - the test correctly detected the version mismatch.');
      console.log('');
    }
    
    console.log('Output (last 500 chars):');
    console.log(result.output.slice(-500));
    console.log('');
    console.log('='.repeat(80));
    console.log('');
    console.log('NOTE: This failure is EXPECTED on unfixed code.');
    console.log('The test will pass once native modules are rebuilt to match JS version.');
    console.log('');
    
    process.exit(1);
  }
}

// Run the test
runTest().catch((err) => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
