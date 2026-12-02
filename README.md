# Kanban board practice

A React and TypeScript Kanban exercise, saved as a work-in-progress learning checkpoint. The repository also includes the original plain TypeScript workspace.

## Run the React app

Use Node.js 22.12+ and npm. From the repository root:

```sh
npm ci
npm start --workspace react-task
```

Open the local address printed by Vite.

## Check and build

```sh
npm exec --workspace react-task -- tsc --noEmit
npm run build --workspace react-task
```

## Current checkpoint

- The React app fetches three mock tasks after a one-second delay.
- Initial data contains two Todo tasks and one Doing task.
- The Todo list filters tasks by status and renders stable task IDs as keys.
- Clicking a Todo task updates its status to Doing using an immutable state update.
- The Doing column renders tasks with Doing status, including tasks moved from Todo.
- The Done column currently has a heading only.
- Initial fetching uses an empty effect dependency array to avoid repeatedly replacing local changes.

## Remaining work

- Render the Done task list.
- Implement Doing-to-Done movement and keep Done tasks non-interactive.
- Start all three tasks in Todo to match the exercise requirement.
- Use keyboard-accessible task controls.
- Add loading, error and empty states, plus cleanup for stale fetch results.
- Add the optional new-task form and focused interaction tests.

The saved application logic is preserved as written. This checkpoint is not a completed Kanban implementation.

## Layout

- `packages/react/src/App.tsx`: current React practice implementation.
- `packages/react/src/styles.css`: board styling.
- `packages/react/src/kanban-board-visual-spec.png`: supplied visual reference.
- `packages/web/`: plain TypeScript starter and its own run instructions.
