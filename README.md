# Raphael AI

A hybrid-minded Android AI assistant built with Expo / React Native.

## Current features
- Raphael-inspired dark blue HUD interface
- Chat integration for Gemini, OpenAI Chat Completions, and OpenRouter
- Up to 10 optional API key slots with provider/model selection
- API keys stored using Expo SecureStore (Android encrypted secure storage)
- Female voice output using device text-to-speech
- Local skill cards for analysis and calculations

## Setup
1. Install Node.js and Expo CLI.
2. Run `npm install`.
3. Run `npx expo start`.

## Security notes
- Never commit API keys. They are stored on-device through SecureStore.
- Provider requests are sent directly to the selected provider.
- Do not embed private API keys in source code.

## Roadmap
Speech input, encrypted local knowledge vault, permission-gated Android actions, provider health checks, and automated tests.
