
# DevTrace — Smart Bug & Issue Investigation Workspace

DevTrace is a MERN-stack web application designed to simplify bug tracking and issue investigation. It provides a centralized workspace to manage software issues, track their lifecycle, collaborate through comments, monitor activity, and visualize project insights.

## Features

- **Dashboard** – Overview of issues and status-based metrics.
- **Issue Management** – Create, view, update, and delete issues.
- **Search & Filtering** – Quickly find and manage issues.
- **Comments** – Add discussion and investigation context to issues.
- **Activity History** – Track actions and updates within the workspace.
- **Kanban Board** – Visualize issues across different workflow stages.
- **Insights Charts** – Analyze issue data through charts and visual summaries.
- **Settings** – Access workspace settings.
- **Authentication** – User authentication and protected functionality.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- JavaScript

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JSON Web Tokens (JWT)
- bcrypt

## Project Structure

```text
DevTrace/
├── client/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Yosritha28/DevTrace.git
cd DevTrace
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## API Health Check

If the backend health endpoint is enabled:

```text
http://localhost:5000/api/health
```

## Testing Checklist

- User authentication
- Issue creation, editing, and deletion
- Issue search and filtering
- Issue status updates
- Comment creation
- Activity history updates
- Kanban workflow
- Insights charts
- Dashboard metrics
- Navigation between pages
- Database persistence after refresh

## Security

- Environment variables are used for sensitive configuration.
- Database credentials and JWT secrets should not be committed.
- `.env` should be included in `.gitignore`.

## Assessment Context

DevTrace was developed as a Software Developer Intern assessment project for **Frigga Cloud**.

The project focuses on building a functional MERN-stack application with an intuitive interface, organized issue workflows, and a polished dark SaaS-style UI/UX.

## Author

**Yosritha**

<!-- GitHub: [Yosritha28](https://github.com/Yosritha28) -->

GitHub Project Repository: [DevTrace](https://github.com/Yosritha28/DevTrace)
