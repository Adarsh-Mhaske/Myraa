# MYRAA — Autonomous Desktop & Screen-Vision AI Companion

MYRAA is an Electron + Node.js + Python desktop AI assistant powered by **Google Gemini Multimodal Live API** (`gemini-3.1-flash-live-preview`). It sees your screen in real time, listens to voice commands, and autonomously operates desktop applications and web browsers using mouse and keyboard automation.

## Key Features

- **Real-Time Screen Vision:** Captures the active display via Electron `desktopCapturer` / `getDisplayMedia` (`1280×720`, JPEG `0.55`, ~1 FPS with frame deduplication) and streams frames to Gemini Live.
- **Voice-First Multimodal Interaction:** 16 kHz PCM microphone input and 24 kHz PCM audio output (`Modality.AUDIO`).
- **Autonomous Computer Use:** Sequential tool-calling loop (`openApplication`, `openWebsite`, `mouseClick`, `keyboardType`, `keyboardPress`, `mouseScroll`) with DPI-aware `pyautogui` coordinate scaling (`1920×1080` → physical screen resolution) and post-action settle delays.
- **Intent Expansion & Verification:** Interprets high-level Hinglish/Hindi/English requests, plans multi-step actions, verifies results on the live screen vision feed, and retries if an action did not take effect.
- **Persistent Memory:** Background memory consolidation via `gemini-3.5-flash`.

## Project Structure

```text
github-upload/
├── electron/
│   ├── main.cjs        # Electron main process, single-instance lock, screen-share handler
│   ├── preload.cjs     # Context-isolated IPC bridge
│   └── splash.html     # Startup splash screen
├── dist/
│   ├── index.html      # Frontend entry
│   ├── server.cjs      # Express + WebSocket + Gemini Live & desktop automation bridge
│   └── assets/         # Bundled React + Vite UI assets
├── package.json        # Node dependencies and entrypoint
├── .gitignore          # Excludes binaries, node_modules, secrets, and logs
└── README.md
```

## Prerequisites

- **Node.js** 18+ (or Electron runtime)
- **Python** 3.10+ with `pyautogui` installed:
  ```bash
  pip install pyautogui
  ```
- A valid **Gemini API Key** (configured via MYRAA Settings UI or `GEMINI_API_KEY`).

## Setup & Run

1. Install Node dependencies:
   ```bash
   npm install
   ```
2. Start the Electron app:
   ```bash
   npx electron .
   ```
3. In the MYRAA window, add your Gemini API key in **Settings**, enable **SHARE SCREEN**, and give a voice command.

## Notes for GitHub Upload

- Compiled binaries (`MYRAA.exe`, `*.dll`, `myraa-agent.exe`), `node_modules/`, `secrets.json`, and runtime logs are excluded via `.gitignore` to keep the repository lightweight and safe.
