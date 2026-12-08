/**
 * Expo config plugin: signs release builds with the Play upload key when it is provided
 * through environment variables (in CI, from GitHub secrets). Without them, release
 * builds keep the debug key, so the test APK workflow still works.
 *
 *   PAWCARE_UPLOAD_STORE_FILE      absolute path to the upload keystore (.jks)
 *   PAWCARE_UPLOAD_STORE_PASSWORD
 *   PAWCARE_UPLOAD_KEY_ALIAS
 *   PAWCARE_UPLOAD_KEY_PASSWORD
 *   PAWCARE_VERSION_CODE           optional; overrides android.versionCode
 */
const { withAppBuildGradle } = require('expo/config-plugins');

// Declared only when the key is provided: an empty signing config fails the build.
const SIGNING = `
        if (System.getenv('PAWCARE_UPLOAD_STORE_FILE')) {
            release {
                storeFile file(System.getenv('PAWCARE_UPLOAD_STORE_FILE'))
                storePassword System.getenv('PAWCARE_UPLOAD_STORE_PASSWORD')
                keyAlias System.getenv('PAWCARE_UPLOAD_KEY_ALIAS')
                keyPassword System.getenv('PAWCARE_UPLOAD_KEY_PASSWORD')
            }
        }`;

function applySigning(gradle) {
  if (gradle.includes('PAWCARE_UPLOAD_STORE_FILE')) return gradle;
  // Add a release signing config next to the debug one.
  gradle = gradle.replace(/signingConfigs\s*\{\s*\n(\s*)debug\s*\{[^}]*\}/, (m) => `${m}${SIGNING}`);
  // Use it for release builds when the key is present.
  gradle = gradle.replace(
    /(release\s*\{[^{}]*?)signingConfig signingConfigs\.debug/,
    "$1signingConfig = System.getenv('PAWCARE_UPLOAD_STORE_FILE') ? signingConfigs.release : signingConfigs.debug",
  );
  // Play needs a higher versionCode on every upload.
  gradle = gradle.replace(/versionCode (\d+)/, "versionCode = (System.getenv('PAWCARE_VERSION_CODE') ?: '$1').toInteger()");
  return gradle;
}

module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, (c) => {
    c.modResults.contents = applySigning(c.modResults.contents);
    return c;
  });
};
module.exports.applySigning = applySigning;
