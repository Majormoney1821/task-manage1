# TaskFlow — Task Management App

A responsive task manager built as a React learning project. Organize tasks by project and category, set priorities and due dates, and track progress across several views.

## Features

- Add, edit, complete, and delete tasks
- Store tasks in browser `localStorage`
- Search tasks and filter by status, category, and overdue state
- Sort tasks by priority or due date
- Group tasks on the Board and Projects pages
- Review due dates by month on the Calendar page
- View status, priority, and category summaries in Analytics
- Explore how JavaScript `map()` renders lists on the Map Demo page
- Responsive Tailwind CSS layout for desktop and mobile

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Open the local address printed by Vite.

## Available scripts

```sh
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Check source code with Oxlint
```

## Project structure

```text
src/
├── components/
│   ├── Sidebar.jsx
│   ├── TaskCard.jsx
│   └── TaskForm.jsx
├── data/
│   └── tasks.js
├── pages/
│   ├── Analytics.jsx
│   ├── Board.jsx
│   ├── Calendar.jsx
│   ├── Dashboard.jsx
│   ├── MapDemo.jsx
│   └── Projects.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Data storage

Tasks are stored in this browser under the `task-manager-tasks` localStorage key. They are not synced to an account or another device. The Map Demo uses sample data from `src/data/tasks.js`; interactive tasks are managed by the app state in `src/App.jsx`.

## Built with

React, JavaScript, Vite, and Tailwind CSS.
