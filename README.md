# Auth Service

Authentication and authorization service for the sports team management system.

## Functionality

### User Registration
- Create account (email + password)
- Google OAuth authentication
- Phone number support
- Store minimal user information
- Send UserCreated event to PubSub

### Authentication
- Login with email + password
- OAuth via Google
- Issue JWT tokens (access + refresh)
- Store refresh tokens in PostgreSQL

### Authorization
- Validate JWT tokens
- Support roles: USER, ADMIN, PLAYER
- Claims in JWT:
  ```json
  {
    "sub": "user-123",
    "role": "player",
    "teams": ["team-1", "team-2"]
  }
  ```

### Session Management
- Logout with refresh token invalidation
- Logout from all devices
- Track active sessions

## Technologies

- **NestJS** - Node.js framework
- **Prisma** - Database ORM
- **PostgreSQL** - Main database
- **JWT** - Authentication tokens
- **Passport** - Authentication strategies
- **Google OAuth 2.0** - Social authentication

## Installation and Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Database Setup
1. Copy `env.example` to `.env` and configure environment variables
2. Configure `DATABASE_URL` for PostgreSQL connection

### Google OAuth Setup
1. Create a project in Google Cloud Console
2. Enable Google+ API
3. Create OAuth 2.0 credentials
4. Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to `.env`

### Run Migrations
```bash
npx prisma migrate dev
```

### Generate Prisma Client
```bash
npx prisma generate
```

### Seed Test Data
```bash
npm run prisma:seed
```

### Run in Development Mode
```bash
npm run start:dev
```

### Build for Production
```bash
npm run build
npm run start:prod
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - Logout
- `POST /api/v1/auth/logout-all` - Logout from all devices
- `GET /api/v1/auth/google` - Google OAuth
- `GET /api/v1/auth/google/callback` - Google OAuth callback

### Users
- `GET /api/v1/users/profile` - Current user profile
- `PATCH /api/v1/users/profile` - Update profile
- `GET /api/v1/users/:id` - Get user (admin only)
- `PATCH /api/v1/users/:id` - Update user (admin only)
- `DELETE /api/v1/users/:id` - Delete user (admin only)

## Test Users

After running seed, the following test users are created:

- **Administrator**: `admin@sport-team.com` / `admin123`
- **Player**: `player@sport-team.com` / `player123`
- **User**: `user@sport-team.com` / `user123`

## Integration with Other Services

### JWT Claims
JWT tokens contain the following information:
- `sub` - User ID
- `email` - User email
- `role` - User role (USER, ADMIN, PLAYER)
- `teams` - Array of user team IDs (for future integration)

### Events
When a user is created, a `user.created` event is sent with data:
```json
{
  "userId": "user-123",
  "email": "user@example.com",
  "provider": "LOCAL",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Token Validation
Other services can validate JWT tokens locally using a public key, or contact the Auth Service via HTTP/gRPC for validation.

## Security

- Passwords are hashed using bcrypt
- JWT tokens have limited lifetime
- Refresh tokens are stored in database and can be revoked
- CORS configured for frontend
- Input validation using class-validator

## Development

### Project Structure
```
src/
├── auth/                 # Authentication module
│   ├── dto/             # Data Transfer Objects
│   ├── events/          # Event handlers
│   ├── guards/          # Route protection guards
│   ├── interfaces/      # TypeScript interfaces
│   ├── strategies/      # Passport strategies
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── users/               # Users module
├── common/              # Common components
├── prisma/              # Prisma service
└── main.ts              # Entry point
```

### Testing
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Code coverage
npm run test:cov
```

### Linting
```bash
npm run lint
```