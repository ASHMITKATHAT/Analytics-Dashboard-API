# Analytics Dashboard API

Enterprise-grade RESTful API for analytics data management, built with Express, TypeScript, and MongoDB.

## Features

- User authentication with JWT (register, login, profile management)
- Role-based access control (Admin / User)
- CRUD operations for analytics metrics
- Advanced analytics endpoints with MongoDB aggregation
- Dashboard summary with category breakdowns and trends
- Request validation using Zod schemas
- Rate limiting and security headers (Helmet)
- Request logging with Winston (file rotation)
- Pagination and response formatting utilities
- Graceful error handling with custom error classes
- MongoDB connection with retry logic
- Docker support

## Tech Stack

- **Runtime:** Node.js 20
- **Framework:** Express 4.x
- **Language:** TypeScript 5.x
- **Database:** MongoDB with Mongoose 8.x
- **Validation:** Zod
- **Auth:** JSON Web Tokens + bcrypt
- **Logging:** Winston
- **Security:** Helmet, express-rate-limit, CORS

## Getting Started

### Prerequisites

- Node.js >= 20
- MongoDB >= 6.0
- npm or yarn

### Installation

```bash
git clone <repo-url>
cd Analytics-Dashboard-API
npm install
```

### Configuration

Copy the environment template and adjust values:

```bash
cp .env.example .env
```

### Development

```bash
npm run dev
```

Server starts at `http://localhost:3000` by default.

### Build & Production

```bash
npm run build
npm start
```

### Docker

```bash
docker-compose up --build
```

## API Endpoints

### Health Check

| Method | Path          | Description          |
| ------ | ------------- | -------------------- |
| GET    | `/api/health` | Server health status |

### Authentication

| Method | Path                 | Description          | Auth Required |
| ------ | -------------------- | -------------------- | ------------- |
| POST   | `/api/users/register` | Register new user    | No            |
| POST   | `/api/users/login`    | Login user           | No            |

### User Management

| Method | Path                       | Description           | Auth Required |
| ------ | -------------------------- | --------------------- | ------------- |
| GET    | `/api/users/profile`        | Get current profile   | Yes           |
| PUT    | `/api/users/profile/password` | Update password     | Yes           |
| GET    | `/api/users`               | List all users        | Admin         |
| GET    | `/api/users/:id`           | Get user by ID        | Yes           |
| PUT    | `/api/users/:id`           | Update user           | Admin         |
| DELETE | `/api/users/:id`           | Delete user           | Admin         |

### Metrics

| Method | Path                   | Description            | Auth Required |
| ------ | ---------------------- | ---------------------- | ------------- |
| GET    | `/api/metrics/totals`  | Get recent metrics     | Yes           |
| POST   | `/api/metrics/record`  | Add metric entry       | Admin         |
| DELETE | `/api/metrics/:id`     | Delete metric          | Admin         |

### Analytics

| Method | Path                                    | Description              | Auth Required |
| ------ | --------------------------------------- | ------------------------ | ------------- |
| GET    | `/api/analytics/dashboard`              | Dashboard summary        | Yes           |
| GET    | `/api/analytics/metrics`                | Paginated metrics list   | Yes           |
| GET    | `/api/analytics/metrics/category/:cat`  | Metrics by category      | Yes           |
| GET    | `/api/analytics/metrics/stats/:name`    | Stats for a metric       | Yes           |
| GET    | `/api/analytics/metrics/trend?days=30`  | Metrics over time        | Yes           |

## Project Structure

```
src/
├── config/            # Configuration (DB, logger, rate limiter)
├── controllers/       # Route handlers
├── middlewares/       # Express middlewares (auth, validation, error handler)
├── models/           # Mongoose models
├── routes/           # Express route definitions
├── services/         # Business logic layer
├── types/            # TypeScript type declarations
├── utils/            # Utility functions
└── index.ts          # App entry point
```

## Scripts

| Script             | Description                       |
| ------------------ | --------------------------------- |
| `npm run build`    | Compile TypeScript                |
| `npm start`        | Start production server           |
| `npm run dev`      | Start development server          |
| `npm run dev:watch`| Auto-restart on file changes      |
| `npm test`         | Run tests                         |
| `npm run test:coverage` | Run tests with coverage      |
| `npm run lint`     | Lint source code                  |
| `npm run format`   | Format code with Prettier         |
| `npm run typecheck`| TypeScript type checking          |
| `npm run clean`    | Remove build artifacts            |
