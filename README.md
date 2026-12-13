# DevTrace — Smart Bug & Issue Investigation Workspace

DevTrace is a MERN-stack workspace for managing, tracking, and investigating software bugs and issues. It brings issue management, team discussion, activity history, workflow visualization, and dashboard insights into one dark-themed interface.

## Features

- **Dashboard** — issue overview and status-based metrics.
- **Issue Management** — create, view, update, and delete issues; search and manage issue details.
- **Comments** — discuss issues and keep investigation context together.
- **Activity History** — review actions and updates recorded across the workspace.
- **Kanban Board** — visualize issue lifecycle/status across workflow columns.
- **Insights Charts** — view chart-based summaries of issue data.
- **Settings and Navigation** — access the app’s main workspace sections.
- **Authentication** — user authentication with protected functionality (where enabled in the current build).

## Technology Stack

- **Frontend:** React, Vite, JavaScript
- **Backend:** Node.js, Express.js, JavaScript
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT and bcrypt (where configured)

## Project Structure

```text
DevTrace/
├── client/       # React + Vite frontend
└── server/       # Express backend and MongoDB integration
```

> Folder names may differ depending on the repository's current structure.

## Prerequisites

- Node.js and npm
- MongoDB Atlas connection string (or a local MongoDB instance)
- Git

## Setup and Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Yosritha28/DevTrace.git
cd DevTrace
```

### 2. Configure the backend

Open the backend folder and install dependencies:

```bash
cd server
npm install
```

Create a `.env` file in the backend directory. Add the environment variables used by your server configuration, for example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_strong_secret
```

Use the exact variable names expected by the project's `server/config/db.js` and authentication middleware. Do not commit `.env`.

Start the backend:

```bash
npm run dev
```

If the project does not define a `dev` script, use:

```bash
node server.js
```

### 3. Configure the frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite (commonly `http://localhost:5173`).

## API Health Check

If the health endpoint is enabled, check:

```text
http://localhost:5000/api/health
```

## Testing Checklist

Before presenting or submitting the project, manually verify:

- Register/login/logout (if authentication is enabled).
- Create, edit, search/filter, change status, and delete an issue.
- Confirm issue updates persist after refresh.
- Add a comment and confirm it appears on the issue.
- Confirm activity entries are recorded and visible.
- Move issues across Kanban statuses and verify persistence.
- Open Insights charts and confirm they reflect the current issue data.
- Check navigation between Dashboard, Issues, Kanban, Insights, Activity, and Settings.
- Check browser console and backend terminal for errors.

## Environment and Security

- Keep credentials and secrets in `.env`.
- Never commit `.env`, database credentials, or JWT secrets.
- Configure frontend API base URL to match the backend address used locally.

## Assessment Context

DevTrace was developed as a MERN-stack Software Developer Intern assessment project for Frigga Cloud. The implementation prioritizes a polished dark SaaS interface, intuitive navigation, and beginner-explainable functionality.

## Author

Yosritha  
GitHub: [Yosritha28](https://github.com/Yosritha28)

Project Repository: [DevTrace](https://github.com/Yosritha28/DevTrace.git)