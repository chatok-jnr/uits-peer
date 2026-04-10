# UITS Peer Backend - Frontend Integration Guide

This README documents the currently available auth endpoints and expected payloads so frontend integration is straightforward.

## Quick API Info

- Backend base URL: `http://localhost:8080`
- API base path: `http://localhost:8080/api`
- Auth header for protected APIs: `Authorization: Bearer <jwtToken>`
- Token expiry unit: milliseconds (`expiresIn`)

## Available Auth Endpoints

| Method | Endpoint | Public | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/signup` | Yes | Register user and return JWT |
| POST | `/api/auth/login` | Yes | Login with email/password and return JWT |
| GET | `/api/auth/oauth2/google` | Yes | Returns Google OAuth2 authorization path |
| GET | `/api/auth/me` | No | Returns the authenticated user's profile |

## 1) Signup

- **URL:** `POST /api/auth/signup`

Request:

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "dateOfBirth": "2000-01-15",
  "profilePicUrl": "https://example.com/avatar.jpg",
  "phone": "+85512345678",
  "gender": "Male",
  "password": "strong-password"
}
```

Success (`201`):

```json
{
  "refreshToken": null,
  "jwtToken": "<jwt_token>",
  "expiresIn": 3600000,
  "user": {
    "id": "f5fd3f23-8f7c-4f8d-b977-9fd57b2f8aa1",
    "fullName": "John Doe",
    "email": "john@example.com",
    "dateOfBirth": "2000-01-15",
    "profilePicUrl": "https://example.com/avatar.jpg",
    "phone": "+85512345678",
    "gender": "Male",
    "createdAt": "2026-04-09T09:10:11.000+00:00",
    "updatedAt": "2026-04-09T09:10:11.000+00:00"
  }
}
```

Validation rules:

- `fullName`: required
- `email`: required and valid email
- `dateOfBirth`: required
- `password`: required

## 2) Login

- **URL:** `POST /api/auth/login`

Request:

```json
{
  "email": "john@example.com",
  "password": "strong-password"
}
```

Success (`200`):

```json
{
  "refreshToken": null,
  "jwtToken": "<jwt_token>",
  "expiresIn": 3600000,
  "user": {
    "id": "f5fd3f23-8f7c-4f8d-b977-9fd57b2f8aa1",
    "fullName": "John Doe",
    "email": "john@example.com",
    "dateOfBirth": "2000-01-15",
    "profilePicUrl": "https://example.com/avatar.jpg",
    "phone": "+85512345678",
    "gender": "Male",
    "createdAt": "2026-04-09T09:10:11.000+00:00",
    "updatedAt": "2026-04-09T09:10:11.000+00:00"
  }
}
```

## 3) Google OAuth2 Entry

- **URL:** `GET /api/auth/oauth2/google`

Success (`200`):

```json
{
  "authorizationPath": "/oauth2/authorization/google"
}
```

Frontend should redirect browser to:

- `http://localhost:8080/oauth2/authorization/google`

## Google OAuth2 Browser Flow

1. Frontend calls `GET /api/auth/oauth2/google`.
2. Frontend redirects user to backend auth URL.
3. User signs in with Google.
4. Backend receives callback at `/login/oauth2/code/google`.
5. Backend redirects to frontend callback URL with:
   - success: `?token=<jwt_token>`
   - failure: `?error=oauth2_login_failed`

Default callback configured in backend:

- `http://localhost:5173/oauth2/redirect`

Frontend callback page should also call `GET /api/auth/me` with the returned bearer token to hydrate the current user profile after the redirect.

Frontend callback page should:

- Read `token` query param and store it.
- If `error` is present, show a login error state.
- Redirect user to app dashboard/home.

## Error Responses

### Validation errors (`400`)

Field map shape:

```json
{
  "email": "Email is invalid",
  "password": "Password is required"
}
```

### Auth/domain errors

`ErrorResponse` shape:

```json
{
  "timestamp": "2026-04-09T10:10:10",
  "status": 401,
  "error": "Unauthorized",
  "message": "Bad credentials",
  "path": "api/auth/login"
}
```

Common statuses:

- `401` invalid credentials
- `404` user not found
- `409` email already exists

## Suggested Frontend Env (Vite)

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_OAUTH2_CALLBACK_PATH=/oauth2/redirect
```

If the frontend runs on a different origin, the backend must allow that origin in CORS for browser fetches such as `GET /api/auth/oauth2/google` and `GET /api/auth/me`.

## Required Backend Env

```env
DB_USERNAME=...
DB_PASSWORD=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
JWT_SECRET=...
```

`JWT_SECRET` must be a valid Base64 string for HS256.

## Testing

- `./mvnw test` uses the in-memory H2 datasource defined in [`src/test/resources/application.properties`](src/test/resources/application.properties).
- The test profile also supplies placeholder Google OAuth2 and JWT values, so the context-load test does not require live Postgres or Google credentials.

## Run Backend Locally

```zsh
cd /home/chatok-junior/Documents/projects/uits-peer/backend
export DB_USERNAME=your_db_username
export DB_PASSWORD=your_db_password
export GOOGLE_CLIENT_ID=your_google_client_id
export GOOGLE_CLIENT_SECRET=your_google_client_secret
export JWT_SECRET=your_base64_jwt_secret
./mvnw spring-boot:run
```

## Integration Notes

- Google OAuth2 must be done via browser redirect (not pure XHR).
- Most non-auth routes are JWT-protected.
- If frontend/backend run on different origins and requests fail, add/update backend CORS config.
