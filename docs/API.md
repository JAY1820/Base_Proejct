# API Documentation

## Authentication (`/api/auth`)

### Register
- **URL**: `/register`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response**: `201 Created`

### Login
- **URL**: `/login`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response**: `200 OK` with `{ accessToken, refreshToken, user }`

### Refresh Token
- **URL**: `/refresh`
- **Method**: `POST`
- **Body**: `{ "refreshToken": "..." }`
- **Response**: `200 OK` with `{ accessToken }`

### Me (Profile)
- **URL**: `/me`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `200 OK` with User object

---

## User Management (`/api/users`)
*Requires `user.read`, `user.update`, `user.delete` permissions respectively.*

- `GET /`: List all users.
- `PUT /:id/roles`: Update roles for a user. Body: `{ "roleIds": ["..."] }`
- `DELETE /:id`: Delete a user.

---

## Role Management (`/api/roles`)
*Requires `role.manage` permission.*

- `GET /`: List all roles.
- `POST /`: Create a role. Body: `{ "name": "Admin", "permissionIds": ["..."] }`
- `PUT /:id/permissions`: Update role permissions. Body: `{ "permissionIds": ["..."] }`
- `DELETE /:id`: Delete a role.

---

## Permissions (`/api/permissions`)
*Requires accessible permission (e.g. `role.manage`).*

- `GET /`: List all system permissions.
