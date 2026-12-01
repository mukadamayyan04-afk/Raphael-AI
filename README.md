# Raphael AI

A React Native / Expo Android AI assistant with a female-presenting avatar, secure API vault, and permission-aware Android shortcuts.

## Current features
- Dark holographic interface with animated Raphael avatar.
- Five primary tabs: Home, Chat, Vault, Skills, Evolve.
- API Vault supports up to 10 secure key slots.
- **Universal API is the primary provider** and is attempted before enabled fallback providers.
- Providers: Universal API, Gemini, OpenAI, OpenRouter, Groq, Anthropic, Mistral, DeepSeek, Perplexity, and Custom API.
- OpenAI-compatible gateways can be configured with a custom HTTPS endpoint and model ID.
- Anthropic uses its Messages API; Gemini uses generateContent.
- API keys are stored with Expo SecureStore on the device.
- Female voice output uses the Android text-to-speech engine.
- Home dashboard follows the compact RAPHAEL AI reference: API shortcut, online state, quick actions, and activity log.
- Chat input keeps a stable React tree while typing; Android avoids the previous height-adjustment loop.
- Quick actions include chat, voice output, diagnostics, and Wi-Fi settings.
- Skills can open Android phone dialer, SMS composer, Clock/alarm, Wi-Fi, Bluetooth, Display, Sound, and Raphael app settings. Calls and messages remain user-confirmed in the system apps.
- Assistant replies can be copied to the Android clipboard.

## API setup
1. Open Vault.
2. Add the Universal API key and its HTTPS OpenAI-compatible endpoint first.
3. Add one or more provider-specific fallback keys in additional slots.
4. Enable only the keys you want Raphael to use. Universal API is always tried first when enabled.
5. Set model IDs supported by your API account.

Do not commit API keys or paste them into public chats. Never hardcode secrets in the source code.

## Build 1.4.0 additions and verified scope
- Knowledge Vault supports local note search; matching notes are attached to chat context using simple keyword matching (not vector search, embeddings, or PDF ingestion).
- Existing memory remains user-approved and stored locally. No autonomous code modification is performed.
- Voice output is available through Android text-to-speech. Voice input, notification listener, full native action engine, image generation, and incoming-call monitoring/answering/live AI caller speech are not implemented in this release.
- Android shortcuts open supported system apps/settings; they do not silently change protected settings or perform calls/messages.

## Android control and call assistant status
Android does not grant ordinary apps unrestricted device control. This build opens supported system panels and system apps; it does not silently place calls or send messages. Incoming-call monitoring, answering, and AI speech to a caller are not active in this build. A proper caller-ID feature needs the user-selected Android call-screening role; answering calls needs a dialer/Telecom integration. Android's CallScreeningService is for caller identification and screening, not an AI call-audio bridge. These capabilities must be implemented natively and tested on the target phone before being described as working. See the Android Telecom documentation: https://developer.android.com/develop/connectivity/telecom

Notification reading, direct system toggles, broad app launching, and deeper automation also require additional Android-native modules and explicit user-granted permissions.

## Build
- `npm install`
- `npx expo install --fix`
- `npx expo run:android` or use the repository's GitHub Actions APK workflow.

## Security
- Keys remain in Android SecureStore.
- Requests are sent to the configured API provider.
- Use HTTPS endpoints only.
- Sensitive device actions should require explicit confirmation.


## Raphael AI 1.5.0 — Gameplay Coach

This release adds a **user-selected gameplay screenshot review** flow:
- Choose a screenshot from the device gallery using Android's photo picker permission.
- Analyse the selected still image with an enabled Gemini API key.
- Receive evidence-limited coaching notes and copy the report.
- The app does not run hidden screen recording or capture other apps in the background.

### Important capability boundaries
- This is screenshot-based review, **not live screen reading or continuous gameplay monitoring**.
- Live Android screen capture requires a native MediaProjection foreground-service implementation and explicit Android consent; it is not shipped in this release.
- Gameplay video analysis/frame extraction is not shipped in this release.
- Video-editor automation is not shipped. Raphael can only hand off media to an editor after an app-specific integration is implemented and tested.
- Screen accessibility inspection, full device-control automation, PDF ingestion/vector RAG and incoming-call answering remain unimplemented.
- Analysis is limited to visible evidence in the selected screenshot. It cannot infer hidden game state, exact reaction time, hitboxes or unseen events.

### Build
The GitHub Actions workflow `.github/workflows/android-apk.yml` builds the release APK on pushes to `main`. The release version is 1.5.0 (Android versionCode 13).
