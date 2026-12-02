# Kanban Board

A simple TypeScript-based Kanban board implementation.

## Project Structure

```
packages/web/
├── kanban-board-visual-spec.png  # Visual specification/mockup
├── index.html                    # Main HTML file
└── src/
    ├── script.ts                 # Application Logic
    ├── styles.css                # Application styling
    └── script.js                 # Compiled JavaScript (auto-generated)
```

## Getting Started

### Prerequisites

- Node.js (v22 or higher)
- npm

## Available Scripts

* Watch for file changes and automatically recompiles TypeScript into JavaScript.
  ```bash
  npm run start
  ```

* Compile the TypeScript file to JavaScript once.
  ```bash
  npm run compile
  ```

## Running the Application

1. **Compile the TypeScript** (choose one):
   ```bash
   # Start continuous watch
   npm run start

   # Or one-time compilation
   npm run compile
   ```

2. **Open the application**:
   - Open `index.html` in your web browser
