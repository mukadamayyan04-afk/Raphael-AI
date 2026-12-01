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
- Permission-aware shortcuts open Android Wi-Fi, Bluetooth, Display, Sound, and Raphael app settings.

## API setup
1. Open Vault.
2. Add the Universal API key and its HTTPS OpenAI-compatible endpoint first.
3. Add one or more provider-specific fallback keys in additional slots.
4. Enable only the keys you want Raphael to use. Universal API is always tried first when enabled.
5. Set model IDs supported by your API account.

Do not commit API keys or paste them into public chats. Never hardcode secrets in the source code.

## Android control limitations
Android does not grant ordinary apps unrestricted device control. This build opens supported system settings panels and the app-permission screen. Direct toggles, notification reading, app launching, and deeper automation require additional Android-native modules and explicit user-granted permissions; they are not represented as completed features here.

## Build
- `npm install`
- `npx expo install --fix`
- `npx expo run:android` or use the repository's GitHub Actions APK workflow.

## Security
- Keys remain in Android SecureStore.
- Requests are sent to the configured API provider.
- Use HTTPS endpoints only.
- Sensitive device actions should require explicit confirmation.
