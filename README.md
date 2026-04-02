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
    ├── health.ts         # Health check endpoint
    └── users.ts          # User routes
```

## Architecture

This project follows a **layered architecture** pattern:

1. **Routes Layer** (`src/routes/`): HTTP endpoints and request handling
2. **Middleware Layer** (`src/middleware/`): Cross-cutting concerns (auth, validation)
3. **Service Layer**: Business logic (to be implemented)
4. **Data Access Layer** (`src/db/`): Database connection and schema

## Authentication

The application uses Better Auth for authentication with email/password support.

### Protected Routes

Use the `authGuard` middleware to protect routes:

```typescript
import { authGuard } from './middleware/auth-guard';

app.use('/protected', authGuard(), ({ user }) => {
  return { message: `Hello, ${user.email}!` };
});
```

### Auth Endpoints

Better Auth provides the following endpoints automatically:

- `POST /api/auth/sign-up` - Register new user
- `POST /api/auth/sign-in` - Sign in user
- `POST /api/auth/sign-out` - Sign out user
- `GET /api/auth/session` - Get current session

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
| bio | text | - |
| created_at | timestamp | DEFAULT NOW(), NOT NULL |
| updated_at | timestamp | DEFAULT NOW(), NOT NULL |

## Testing

Test the authentication flow:

1. **Register a user**:
   ```bash
   curl -X POST http://localhost:3000/api/auth/sign-up \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"strongpassword123","name":"Test User"}'
   ```

2. **Sign in**:
   ```bash
   curl -X POST http://localhost:3000/api/auth/sign-in \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"strongpassword123"}'
   ```

3. **Access protected route** (with session cookie from sign-in)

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
