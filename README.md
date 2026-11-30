# MYRAA — Autonomous Desktop & Screen-Vision AI Companion

MYRAA is an Electron + React + Node.js + Python desktop AI assistant powered by **Google Gemini Multimodal Live API** (`gemini-3.1-flash-live-preview`), with built-in support for **OpenRouter** and **Custom Gateways**. It sees your screen in real time, listens to voice commands, operates Windows desktop apps via OS Accessibility Tree (`agent-desktop`), and automates Chrome via **Nanobrowser**.

> Full feature & architecture reference: [MYRAA_Features_and_TechStack.pdf](docs/MYRAA_Features_and_TechStack.pdf)

## Key Features

- **Real-Time Screen Vision:** Captures active display via Electron `desktopCapturer` / `getDisplayMedia` (`1280×720` JPEG @ 1 FPS with deduplication & post-action force-sync).
- **Voice-First Multimodal Pipeline:** 16 kHz PCM microphone input and 24 kHz PCM audio output (`Modality.AUDIO` on Gemini Live; VAD + Windows `System.Speech` for OpenRouter/Custom Gateway).
- **OS Accessibility Tree (`agent-desktop`):** Exact `@ref_id` control (`uiSnapshot`, `uiClickRef`, `uiTypeRef`, `uiFind`, `uiListWindows`, `uiFocusWindow`) for desktop apps without pixel guessing.
- **Chrome + Nanobrowser Automation:** Expands queries, opens Chrome + Nanobrowser, inputs & submits queries, monitors every 4s via `waitSeconds`, verifies the final screenshot, and auto-closes the extension panel.
- **Zero-Drop UTF-16 Typing & App Lifecycle:** Uses UTF-16LE clipboard paste (`clip` + `Ctrl+V`) for clean formatting/spelling, plus native `closeApplication` and `closeWindow`.
- **Multi-Provider AI Gateway:** Switch between **Gemini**, **OpenRouter**, and **Custom Gateway** from **Settings → General**.
- **4-Layer Self-Learning Memory:** Working, Episodic (`episodes.json`), Semantic (`app_facts.json`), and Procedural (`workflows.json`) memory + checkpoints & audit log in `%APPDATA%\myraa\memory\`, with a **Memory Guide** and **Add Memory** UI in Settings.

## Project Structure

```text
github-upload/
├── assets/
│   ├── icon.ico        # Windows app & installer icon (256x256)
│   └── icon.png        # PNG icon
├── dist/
│   ├── index.html      # Frontend entry
│   ├── server.cjs      # Express + WebSocket + AI Gateway + Automation bridge
│   └── assets/         # Bundled React + Vite UI assets
├── docs/
│   └── MYRAA_Features_and_TechStack.pdf
├── electron/
│   ├── main.cjs        # Electron main process, single-instance lock, screen-share handler
│   ├── preload.cjs     # Context-isolated IPC bridge
│   └── splash.html     # Startup splash screen
├── package.json        # Dependencies, scripts & electron-builder config
├── .gitignore          # Excludes binaries, node_modules, secrets, and logs
└── README.md
```

## Prerequisites

- **Node.js** 18+
- **Python** 3.10+ with `pyautogui` installed:
  ```bash
  pip install pyautogui
  ```

## Setup, Run & Build

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run in Electron:
   ```bash
   npx electron .
   ```
3. Build Windows Setup `.exe` installer:
   ```bash
   npm run build:exe
   ```

## Security & Privacy

- No API keys or `secrets.json` files are included in this repository.
- User credentials and runtime memory live locally in `%APPDATA%\myraa\`.
