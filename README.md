# FocusBoard

A lightweight, responsive task planner built with plain HTML, CSS and JavaScript. FocusBoard helps people capture tasks, set priorities and keep track of what they have completed. Tasks are stored locally in the browser using `localStorage`.

> **Project status:** Initial working version. This is an independent learning project and is open to iteration.

## Features

- Add tasks with normal, high or low priority.
- Mark tasks as completed or reopen them.
- Filter the list by all, to-do and completed tasks.
- Remove individual tasks or clear all completed tasks.
- See live counts for total, remaining and completed tasks.
- Responsive layout for desktop and mobile.
- Local browser storage; no account or backend required.

## Run locally

No build tools or dependencies are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Add a task to get started.

For a local development server, you can use the VS Code Live Server extension or run `python -m http.server 8000` in the project directory and visit `http://localhost:8000`.

## Project structure

```text
focusboard/
├── index.html   # Accessible page structure
├── styles.css   # Responsive visual design
├── app.js       # Task state, rendering and interactions
└── README.md    # Project documentation
```

## Privacy

Tasks are saved in the current browser profile on the current device. They are not sent to a server. Clearing the browser's site data may remove saved tasks. This project does not currently provide cloud sync or multi-device backup.

## Planned improvements

- Edit existing tasks.
- Add due dates and sort tasks by priority or date.
- Add keyboard shortcuts and more accessibility testing.
- Add automated tests for task operations.
- Explore optional export/import for personal backups.

## Technology

HTML5 · CSS3 · Vanilla JavaScript · Browser `localStorage` API

## License

MIT. See [LICENSE](LICENSE).
