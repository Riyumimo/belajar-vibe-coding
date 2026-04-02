# belajar_vibe_coding

A TypeScript backend application built with Bun, Elysia, Better Auth, and Supabase (PostgreSQL) following layered architecture patterns.

## Tech Stack

- **Runtime**: [Bun](https://bun.com)
- **Framework**: [Elysia](https://elysiajs.com)
- **Authentication**: [Better Auth](https://www.better-auth.com)
- **Database**: [Supabase](https://supabase.com) (PostgreSQL)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team)

## Prerequisites

- [Bun](https://bun.com) installed (v1.3.11 or higher)
- [Supabase](https://supabase.com) account and project

## Setup

### 1. Install Dependencies

```bash
bun install
```

### 2. Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your Supabase database connection string:
   ```env
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.qvemprybosmmozryavgb.supabase.co:5432/postgres"
   ```

   Replace `[YOUR-PASSWORD]` with your Supabase database password.

### 3. Database Migration

Generate and push the schema to Supabase:

```bash
# Generate migration files
bun run db:generate

# Push schema to Supabase
bun run db:push
```

### 4. Run the Application

```bash
# Development mode with hot reload
bun run dev

# Production mode
bun run start
```

The server will start at `http://localhost:3000`

## Project Structure

```
src/
├── index.ts              # Application entry point
├── auth.ts               # Better Auth configuration
├── db/
│   ├── index.ts          # Database connection
│   └── schema.ts         # Database schema definitions
├── middleware/
│   └── auth-guard.ts     # Authentication middleware
└── routes/
    ├── auth.ts           # Authentication routes (register, login, session)
    ├── health.ts         # Health check endpoint
    └── users.ts          # User CRUD routes
```

## Architecture

This project follows a **layered architecture** pattern:

1. **Routes Layer** (`src/routes/`): HTTP endpoints and request handling
2. **Middleware Layer** (`src/middleware/`): Cross-cutting concerns (auth, validation)
3. **Service Layer**: Business logic (to be implemented)
4. **Data Access Layer** (`src/db/`): Database connection and schema

## Authentication

The application uses Better Auth for authentication with email/password support. **Passwords are automatically hashed** by Better Auth before being stored in the database.

### Auth Endpoints

#### Register User (with password)
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "strongpassword123",
  "name": "John Doe"
}
```

Response (201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "123456",
      "email": "user@example.com",
      "name": "John Doe"
    }
  }
}
```

#### Login (with password)
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "strongpassword123",
  "rememberMe": false
}
```

Response (200):
```json
{
  "success": true,
  "message": "Logged in successfully",
  "data": {
    "user": {
      "id": "123456",
      "email": "user@example.com",
      "name": "John Doe"
    }
  }
}
```

#### Get Current Session (Protected)
```http
GET /api/auth/me
```

Response (200):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "123456",
      "email": "user@example.com",
      "name": "John Doe",
      "emailVerified": false,
      "createdAt": "2026-04-02T12:00:00.000Z"
    },
    "session": {
      "id": "session-id",
      "expiresAt": "2026-04-09T12:00:00.000Z"
    }
  }
}
```

### Better Auth Default Endpoints

Better Auth also provides these additional endpoints:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/sign-up` | POST | Alternative registration endpoint |
| `/api/auth/sign-in` | POST | Alternative login endpoint |
| `/api/auth/sign-out` | POST | Sign out user |
| `/api/auth/session` | GET | Get current session |
| `/api/auth/forget-password` | POST | Request password reset |
| `/api/auth/reset-password` | POST | Reset password with token |

## Available Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Start development server with watch mode |
| `bun run start` | Start production server |
| `bun run db:generate` | Generate Drizzle migration files |
| `bun run db:migrate` | Run database migrations |
| `bun run db:push` | Push schema directly to database |

## API Endpoints

### Health Check

```http
GET /health
```

Response:
```json
{ "status": "ok" }
```

### Users

```http
GET /users
```

## Database Schema

### Users Table

| Column | Type | Constraints |
|--------|------|-------------|
| id | serial | PRIMARY KEY |
| name | varchar(255) | NOT NULL |
| email | varchar(255) | NOT NULL, UNIQUE |
| email_verified | boolean | DEFAULT false |
| image | text | - |
| created_at | timestamp | DEFAULT NOW(), NOT NULL |
| updated_at | timestamp | DEFAULT NOW(), NOT NULL |

**Note:** Passwords are stored securely in a separate `account` table managed by Better Auth with automatic hashing.

## Testing

Test the authentication flow with password:

1. **Register a user** (with password):
   ```bash
   curl -X POST http://localhost:3000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"strongpassword123","name":"Test User"}'
   ```

2. **Login** (with password):
   ```bash
   curl -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"strongpassword123"}'
   ```

3. **Access protected route** (get current session):
   ```bash
   curl -X GET http://localhost:3000/api/auth/me \
     -H "Cookie: better-auth.session_token=YOUR_SESSION_TOKEN"
   ```

4. **Test password validation**:
   - Password too short (less than 8 characters): Returns 400 error
   - Invalid email format: Returns 400 error
   - Duplicate email: Returns 400 error
   - Wrong password: Returns 401 error

## Security Notes

- Never commit `.env` file to version control
- Use strong passwords for database and user accounts
- Enable rate limiting for production
- Keep dependencies updated

## References

- [Better Auth Documentation](https://www.better-auth.com)
- [Better Auth with Drizzle](https://www.better-auth.com/docs/adapters/drizzle)
- [Supabase Dashboard](https://supabase.com/dashboard)
- [Drizzle ORM PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql)
- [Elysia Documentation](https://elysiajs.com)

---

This project was created using `bun init` in bun v1.3.11. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
