# 🏡 Real Estate Platform – Backend Service

Backend service for the Real Estate Platform built with **Node.js**, **TypeScript**, and **Redis**, using a relational database PostgreSQL.

---

### Note Redis is not in use for now but it is a mandatory dependency and will be use in future for caching

## 📦 Tech Stack

- **Node.js** (>= 22.x)
- **TypeScript**
- **Redis** Note: for now redis is commented out but it is a mandatory dependency and will be use in future
- **Database** PostgreSQL
- **Nodemon** (development)

---

## ✅ Prerequisites

Before starting the project, ensure the following are installed and running:

### Mandatory

- **Node.js** (LTS)
- **npm**
- **Redis**
- **PostgreSQL**
- **WSL 2** (for Windows users)

---

## 🧪 Environment Variables

Environment variables are required for the application to start.

A setup script is provided to initialize environment files.

```bash
npm run setup-env
```

This script will:

- Create `.env` from `.env.example`
- Validate required keys
- Prevent startup if variables are missing

---

## 📜 Available Scripts

```json
{
  "dev": "nodemon",
  "build": "tsc",
  "start": "node dist/server.js",
  "prettier": "prettier --write \"src/**/*.{ts,tsx}\"",
  "clean": "rm -rf dist node_modules",
  "bootstrap": "npm run clean && npm install && npm run build && npm run setup-env"
}
```

### Script Breakdown

| Script              | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start development server with hot reload     |
| `npm run build`     | Compile TypeScript into `dist/`              |
| `npm start`         | Start production server                      |
| `npm run prettier`  | Format source files                          |
| `npm run clean`     | Remove `dist/` and `node_modules/`           |
| `npm run setup-env` | Initialize environment variables             |
| `npm run bootstrap` | Full clean setup (recommended for first run) |

---

## 🚀 Getting Started (Recommended Flow)

```bash
npm run bootstrap
npm run dev
```

---

## 🔒 Startup Validations

The application **will not start** unless all dependencies are healthy.

### Enforced Checks on Startup

- ✅ Database connection established
- ✅ Redis connection established
- ✅ Required environment variables present

If **any check fails**, the server:

- Logs a clear error
- Exits immediately
- Does **not** start in a degraded state

This is **intentional** to avoid silent runtime failures.

---

## 🧠 Developer Notes

- This project follows **fail-fast principles**
- Redis is mandatory (not optional cache)
- Database connection is blocking
- Environment consistency is enforced via scripts

If you bypass these constraints, **expect undefined behavior**.

---

## Postman Collection

A Postman collection is available in the `docs/postman` directory for documentation and testing of API endpoints.

---

# Developers and Contributors

| [Mohit Pardhi](https://github.com/mohit-pardhi)                          |
| ------------------------------------------------------------------------ |
| ![Mohit Pardhi](https://avatars.githubusercontent.com/u/171795393?s=160) |
| Backend Developer                                                        |
