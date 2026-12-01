import java.util.Properties

// Release signing comes from android/key.properties (never committed).
// AUDIT B-12: there is deliberately NO debug-signing fallback for release builds. A release artifact
// signed with the debug key looks like a release build but can never be uploaded to Google Play, and
// producing one silently is worse than failing the build. Any release-variant task therefore FAILS
// below when the upload key is unavailable. Debug/profile builds are unaffected.
val keyProps = Properties().apply {
    val f = rootProject.file("key.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

gradle.taskGraph.whenReady {
    val wantsRelease = allTasks.any { it.name.contains("Release") }
    if (wantsRelease && !keyProps.containsKey("storeFile")) {
        throw GradleException(
            "Rehlaty release build refused: android/key.properties (storeFile/storePassword/keyAlias/keyPassword) " +
                "is missing, so the release upload key is unavailable. Refusing to sign a release build with the " +
                "debug key. See docs/ANDROID_SIGNING.md."
        )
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
            // Always the release signing config; the task-graph guard above fails the build when the
            // upload key behind it is missing (audit B-12). Never the debug key.
            signingConfig = signingConfigs.getByName("release")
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
