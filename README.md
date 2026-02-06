# Wrizer

A modern, cross-platform markdown note-taking application built with Electron, React, and TypeScript.

---

## About

Wrizer started as a learning project following a YouTube tutorial on Electron development. What began as a simple exercise evolved into a fully-featured desktop application with additional capabilities beyond the original scope.

The application demonstrates:
- Modern Electron development practices with electron-vite
- React with TypeScript for the renderer process
- Jotai for state management
- MDXEditor for rich markdown editing
- Cross-platform desktop development for Windows and macOS

---

## Features

### Core Functionality

- **Markdown Notes**
  - Create, edit, and delete markdown notes
  - Rich text editing with MDXEditor
  - Support for headings, lists, quotes, and code blocks
  - Auto-saving with 3-second throttle
  - Notes stored as `.md` files in user's home directory (`~/Wrizer/`)

- **Note Management**
  - Notes listed in sidebar with preview
  - Sorted by last edit time (most recent first)
  - Welcome note created automatically for new users

### Additional Features (Extended Beyond Tutorial)

- **Theme Toggle**
  - Switch between dark and light modes
  - Fixed toggle button in bottom-left corner
  - Theme preference persisted in localStorage
  - Smooth color transitions across entire UI
  - All components adapt to selected theme

- **Keyboard Shortcuts**
  - `Ctrl+N` / `Cmd+N` - Create new note
  - `Ctrl+S` / `Cmd+S` - Force save current note
  - `Ctrl+Delete` / `Cmd+Delete` - Delete selected note

- **Word and Character Count**
  - Real-time word count display
  - Real-time character count display
  - Fixed position in bottom-right corner
  - Updates instantly as you type

---

## Cross-Platform Support

### Windows

- Native window controls (minimize, maximize, close) via `titleBarOverlay`
- Window controls appear in the title bar area
- Consistent appearance with native Windows applications
- Keyboard shortcuts use `Ctrl` modifier

### macOS

- Native traffic light buttons (close, minimize, maximize)
- Custom positioning of traffic light buttons
- Vibrancy effect for background blur
- Hidden title bar with custom styling
- Keyboard shortcuts use `Cmd` modifier

### Technical Implementation

- `titleBarStyle: 'hidden'` removes default title bar on both platforms
- `titleBarOverlay` configuration provides Windows-specific controls
- `trafficLightPosition` provides macOS-specific button positioning
- `vibrancy` and `visualEffectState` enable macOS blur effects
- Keyboard shortcut hook detects platform and responds to appropriate modifier key

---

## Tech Stack

- **Framework**: Electron 38
- **Build Tool**: electron-vite
- **Frontend**: React 19 with TypeScript
- **State Management**: Jotai
- **Editor**: MDXEditor
- **Styling**: Tailwind CSS 4
- **File System**: fs-extra

---

## Project Setup

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
# Windows
npm run build:win

# macOS
npm run build:mac

# Linux
npm run build:linux
```

---

## Project Structure

```
src/
├── main/                 # Electron main process
│   ├── index.ts          # Main entry, window creation
│   └── lib/              # File system operations
├── preload/              # Preload scripts for IPC
├── renderer/             # React application
│   └── src/
│       ├── components/   # React components
│       ├── hooks/        # Custom React hooks
│       ├── store/        # Jotai atoms and state
│       ├── utils/        # Utility functions
│       └── assets/       # CSS and static assets
└── shared/               # Shared types and constants
```

---

## Recommended IDE Setup

- Visual Studio Code
- ESLint extension
- Prettier extension

---

## License

MIT License - free to use, modify, and distribute. See [LICENSE](LICENSE) for details.
