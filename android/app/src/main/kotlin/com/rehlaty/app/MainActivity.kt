package com.rehlaty.app

import android.content.Intent
import android.os.Build
import android.speech.RecognitionSupport
import android.speech.RecognitionSupportCallback
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel

class MainActivity : FlutterActivity() {
    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        // Local voice navigator (docs/VOICE_NAVIGATOR.md): asks ONLY whether this phone can recognise speech on the device. It never listens,
        // never asks for the microphone and sends nothing anywhere. The speech_to_text plugin silently falls back to the phone's default
        // recognizer (which may use the network) when no on-device model exists, so the app checks here first and never listens otherwise.
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "rehlaty/on_device_speech").setMethodCallHandler { call, result ->
            if (call.method != "installedLanguages") {
                result.notImplemented()
                return@setMethodCallHandler
            }
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || !SpeechRecognizer.isOnDeviceRecognitionAvailable(this)) {
                // below Android 12 there is no on-device recognizer API at all: not available (the child sees the picture cards)
                result.success(mapOf("available" to false, "languages" to emptyList<String>(), "known" to true))
                return@setMethodCallHandler
            }
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
                // Android 12 only tells us the recognizer exists, not which languages are installed
                result.success(mapOf("available" to true, "languages" to emptyList<String>(), "known" to false))
                return@setMethodCallHandler
            }
            val recognizer = SpeechRecognizer.createOnDeviceSpeechRecognizer(this)
            val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(
                RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM
            )
            recognizer.checkRecognitionSupport(intent, mainExecutor, object : RecognitionSupportCallback {
                override fun onSupportResult(support: RecognitionSupport) {
                    recognizer.destroy()
                    result.success(mapOf("available" to true, "languages" to support.installedOnDeviceLanguages.toList(), "known" to true))
                }

                override fun onError(error: Int) {
                    recognizer.destroy()
                    result.success(mapOf("available" to true, "languages" to emptyList<String>(), "known" to false))
                }
            })
        }
    }
}
