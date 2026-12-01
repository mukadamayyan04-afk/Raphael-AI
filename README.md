# Raphael AI — Android assistant

**Current app version:** 1.8.0 · **Android versionCode:** 17 · **Build:** GitHub Actions release APK

Raphael is a React Native / Expo Android assistant with a holographic interface, user-managed cloud API keys, voice output, opt-in speech-to-text, local reminders, screenshot-based gameplay feedback and basic Android app/settings handoffs.

## Working in 1.7.0

- Minimal black interface with a simple Home screen, Chat, Vault, Skills, Evolve and Coach navigation.
- Up to 10 API key slots stored with Android SecureStore.
- Providers: Universal API, Gemini, OpenAI, OpenRouter, Groq, Anthropic, Mistral, DeepSeek, Perplexity and Custom API.
- Provider fallback attempts enabled keys in configured order. Universal API uses an OpenAI-compatible HTTPS endpoint and model ID.
- Provider-specific Get API Key links open the provider's key page.
- Female-presenting voice output uses the Android text-to-speech engine; actual voice gender depends on the device TTS voice installed by the user.
- **Voice input:** speech-to-text starts only when the user taps the microphone and grants microphone/speech permissions. It uses Android's available speech recognition service; availability and language support depend on the device.
- **Local reminders:** user-entered reminders can schedule on-device notifications after notification permission is granted.
- **Gameplay Coach:** the user selects a still screenshot and Gemini Vision analyses only that image.
- Local, user-approved memory and a local notes vault with keyword search.
- Supported Android handoffs: dialer, SMS composer, Clock and selected Settings screens. The user confirms calls/messages in the system app.
- Copy assistant replies to the clipboard.

## Capability audit — do not overstate these

| Capability | Actual status in 1.7.0 |
|---|---|
| Live screen reading / continuous gameplay watching | **Not implemented.** Coach reviews a still image selected by the user. |
| Gameplay video analysis / frame extraction | **Not implemented.** |
| Automatic editing inside another video editor | **Not implemented.** No editor-specific automation API is present. |
| Android device control | **Partial.** Opens supported system screens/apps; no unrestricted control or silent protected-setting changes. |
| Notification reading from other apps | **Not implemented.** Permission to post Raphael's own reminders is not notification-listener access. |
| Incoming call assistant | **Not implemented.** No CallScreeningService, default-dialer role or call-audio bridge is included. |
| PDF ingestion / vector RAG with citations | **Not implemented.** Knowledge Vault is local text notes + keyword matching only. |
| Self-evolving code / autonomous skill installation | **Not implemented.** Memory is user-approved; diagnostics do not rewrite code. |
| Wake phrase / always-on listening | **Not implemented.** Voice capture is tap-to-start only. |
| Image generation | **Not implemented.** |

## Android permission behavior

- Notifications are requested on first launch for Raphael's own reminders.
- Photo-library access is requested for the screenshot picker.
- Microphone and speech recognition permissions are requested only when the user taps the microphone.
- Raphael does not request call-log, contacts, accessibility, notification-listener or screen-capture access in this build because the corresponding native features are not implemented.
- Permissions can be changed later in Android Settings.

## API setup

1. Open Vault.
2. Add a Universal API key with its OpenAI-compatible HTTPS endpoint and model ID, or select a specific provider.
3. Add additional keys in other slots if desired.
4. Enable only the providers you want Raphael to use.
5. Keep API keys private. Never commit them to source control or paste them into public chats.

## Build

The workflow `.github/workflows/android-apk.yml` runs TypeScript validation, Expo prebuild and Gradle release assembly. It uploads the release APK as a GitHub Actions artifact.

- `npm install`
- `npx expo install --fix`
- `npm run check`
- `npx expo prebuild --platform android`
- `cd android && ./gradlew assembleRelease`

A successful CI build proves compilation and packaging; it does not replace testing on the target Redmi phone. Install and verify permissions, voice input, reminders, each API provider, screenshot selection and app handoffs on-device before treating them as production-verified.

## Next native engineering work

Live MediaProjection capture requires a consent-based Android foreground service and capture lifecycle. Notification reading requires an explicit Notification Listener grant and a native listener service. Call screening requires an explicitly selected Android call-screening role and cannot provide an unrestricted cellular call-audio bridge. Video-editor automation requires an editor-specific supported integration; generic Android share handoff is not equivalent to editing. PDF/vector RAG requires document parsing, chunking, embeddings and retrieval with source references. These are intentionally listed as incomplete until implemented and tested.


## 1.7.1 interface update

- Simplified black Home and Chat presentation.
- Chat composer stays in the resized Android window while the keyboard is open; bottom navigation hides while typing to give the conversation more room.
- Permission prompts are feature-triggered: photos for screenshot selection, microphone for voice input, and notifications when scheduling a reminder.
- The Settings screen links to Android's per-app permission controls. Raphael does not request blanket or hidden access.


## 1.8.0 — background-aware commands

- Android launcher shortcuts (long-press the Raphael icon) for **Quick Chat** and **Quick Voice**.
- Quick Voice opens Chat and asks the user to tap the microphone; it does not silently activate the microphone.
- Animated command-state banner for shortcut/notification entry, processing and completion.
- Reminder notifications include an **Open Raphael** action. Tapping the notification or action reopens Chat.
- Remembers the most recent external command label locally for up to 24 hours.
- AppState tracking reports foreground/background transitions.
- Settings links to Android app details for permission and battery/background controls.

### Background and privacy limits

This release does not run an always-on microphone, wake-word detector, hidden screen capture or unrestricted background service. Voice recognition starts only after the user taps the microphone and grants permission. Launcher shortcuts and notification actions open the app; they do not execute arbitrary commands while the app is closed. Battery optimisation exemptions are not silently requested: users review available controls in Android Settings. Test shortcuts, notification actions, process restart and reminder delivery on the target Redmi device.
