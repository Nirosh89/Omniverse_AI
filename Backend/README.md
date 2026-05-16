# Omniverse Backend API

Backend server for Omniverse Chat Application with PostgreSQL database and JWT authentication.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup
Create PostgreSQL database:
```sql
CREATE DATABASE omniverse_db;
```

Run migration:
```bash
psql -U postgres -d omniverse_db -f migrations/001_create_users_table.sql
```

### 3. Environment Variables
Copy `.env.example` to `.env` and update:
- Database credentials
- JWT secret key
- Server port

### 4. Start Server
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/user/profile` - Get user profile (protected)

### Request/Response Examples

#### Register
```json
POST /api/auth/register
{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Features
- JWT authentication
- Password hashing with bcrypt
- PostgreSQL database
- CORS enabled
- Input validation
- Error handling

## Security
- Passwords are hashed using bcrypt
- JWT tokens expire in 24 hours
- Environment variables for sensitive data
- Input sanitization
