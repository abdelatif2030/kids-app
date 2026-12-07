import java.util.Properties

// Release signing comes from android/key.properties (never committed). Without it, release builds fall back to
// the debug key so `flutter run --release` still works, but such a build cannot be uploaded to Google Play.
val keyProps = Properties().apply {
    val f = rootProject.file("key.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

// A release build without android/key.properties must FAIL, never silently use the debug key (Google Play refuses it and it
// would be a key anyone can reproduce). For a local `flutter run --release` on your own phone set
// REHLATY_ALLOW_DEBUG_SIGNING=1 in the environment; the result is then clearly not uploadable.
val hasReleaseKey = keyProps.containsKey("storeFile")
val allowDebugSigning = System.getenv("REHLATY_ALLOW_DEBUG_SIGNING") == "1"
gradle.taskGraph.whenReady {
    val releaseRequested = allTasks.any { it.name.contains("Release", ignoreCase = true) && (it.name.startsWith("assemble") || it.name.startsWith("bundle") || it.name.startsWith("package")) }
    if (releaseRequested && !hasReleaseKey) {
        if (allowDebugSigning) {
            logger.warn("Rehlaty: signing this RELEASE build with the DEBUG key (REHLATY_ALLOW_DEBUG_SIGNING=1). Do NOT upload it.")
        } else {
            throw GradleException(
                "Rehlaty: android/key.properties not found, so a release build would be signed with the debug key. " +
                    "Create the key file (docs/ANDROID_SIGNING.md) or set REHLATY_ALLOW_DEBUG_SIGNING=1 for a local test build."
            )
        }
    }
}

plugins {
    id("com.android.application")
    // The Flutter Gradle Plugin must be applied after the Android and Kotlin Gradle plugins.
    id("dev.flutter.flutter-gradle-plugin")
}

android {
    namespace = "com.rehlaty.app"
    compileSdk = flutter.compileSdkVersion
    ndkVersion = flutter.ndkVersion

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    defaultConfig {
        // Permanent once the app is uploaded to Google Play. Change it BEFORE the first upload if you want another.
        applicationId = "com.rehlaty.app"
        // You can update the following values to match your application needs.
        // For more information, see: https://flutter.dev/to/review-gradle-config.
        minSdk = flutter.minSdkVersion
        targetSdk = flutter.targetSdkVersion
        // Uses the version code from pubspec.yaml. When using split APKs, 1000 * ABI_VERSION
        // is added automatically by Flutter. (https://developer.android.com/studio/build/configure-apk-splits#configure-APK-versions)
        // You can force using the value of versionCode by specifying the `-P force-version-code-ignoring-abi=true`
        // flag during build.
        versionCode = flutter.versionCode
        versionName = flutter.versionName
    }

    // Install-time asset pack (only present when tool/store_asset_pack.sh prepare staged it).
    if (rootProject.findProject(":rehlaty_content") != null) {
        assetPacks += listOf(":rehlaty_content")
    }

    signingConfigs {
        create("release") {
            if (keyProps.containsKey("storeFile")) {
                storeFile = file(keyProps["storeFile"] as String)
                storePassword = keyProps["storePassword"] as String
                keyAlias = keyProps["keyAlias"] as String
                keyPassword = keyProps["keyPassword"] as String
            }
        }
    }

    buildTypes {
        release {
            signingConfig = if (keyProps.containsKey("storeFile")) signingConfigs.getByName("release") else signingConfigs.getByName("debug")
        }
    }
}

kotlin {
    compilerOptions {
        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17
    }
}

flutter {
    source = "../.."
}
