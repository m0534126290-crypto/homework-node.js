# Library Management System

A Node.js server (Express + MongoDB) for managing a library: books, users, borrowing and returning books, and uploading book images.

## Technologies

- **Express** - server and routes
- **MongoDB + Mongoose** - database
- **bcryptjs** - password hashing
- **jsonwebtoken (JWT)** - authentication and permissions
- **Joi** - data validation
- **multer** - image uploads

## Installation and Running

```bash
npm install
npm run dev     # development (nodemon)
npm start       # production
```

## Environment Variables

Create a `.env` file in the project root, based on `.env.example` (`.env` is listed in `.gitignore` and is not pushed to Git):

| Variable | Description | Default |
|---|---|---|
| `PORT` | Port the server listens on | `3000` |
| `DB_URI` | MongoDB connection string (local or Atlas) | - |
| `JWT_SECRET` | Secret key used to sign tokens. **Required** | - |

## Project Structure

```
app.js            - main file
config/           - database connection
models/           - book and user models
controllers/      - the logic of each action
routes/           - routes
middlewares/      - date, errors, permissions, validation, file upload
validations/      - Joi schemas
utils/            - token creation
```

## General API Information

- Request bodies are sent as JSON with the header `Content-Type: application/json` (except image upload, which uses `multipart/form-data`).
- **Authentication:** protected routes require the header `Authorization: Bearer <token>`. The token is received on sign-up or login and is valid for 3 hours.
- **Permissions:**
  - **Everyone** - no login required.
  - **Logged-in user** - a valid token is required.
  - **Self or admin** - a valid token is required, and the `id` in the path must be the logged-in user's id, or the user must have the `admin` role.
  - **Admin** - a valid token of a user with `role: "admin"` is required.
- **Error format:** `{ "error": "message", "status": 400 }`. Validation errors list all the problems in `error`.
- A route that does not exist returns `404`.
- `:id` is a MongoDB ObjectId (a 24-character hexadecimal string).

---

## Routes Summary

| Method | URL | Permissions | Description |
|---|---|---|---|
| GET | `/books` | Everyone | Get all books |
| GET | `/books/:id` | Everyone | Get a book by id |
| POST | `/books` | Admin | Add a book |
| PUT | `/books/:id` | Admin | Update a book |
| DELETE | `/books/:id` | Admin | Delete a book |
| PATCH | `/books/:id/borrow` | Logged-in user | Borrow a book |
| PATCH | `/books/:id/return` | Logged-in user | Return a book |
| PATCH | `/books/:id/image` | Admin | Upload a book image |
| GET | `/users` | Admin | Get all users |
| POST | `/users/signup` | Everyone | Sign up |
| POST | `/users/login` | Everyone | Log in |
| GET | `/users/:id` | Self or admin | Get a user by id |
| PUT | `/users/:id` | Self or admin | Update a user |
| DELETE | `/users/:id` | Self or admin | Delete a user |
| GET | `/images/...` | Everyone | Static files (book images) |

---

## Detailed Documentation - Books

### GET /books

| Field | Value |
|---|---|
| url | `/books` |
| method | GET |
| description | Returns all books |
| permissions | Everyone |
| parameters | - |
| optional parameters | - |
| body | - |
| headers | - |
| returns | An array of books |
| status codes | `200` Success, `500` Server error |

### GET /books/:id

| Field | Value |
|---|---|
| url | `/books/:id` |
| method | GET |
| description | Returns a single book by its id |
| permissions | Everyone |
| parameters | `id` (path) - the book id |
| optional parameters | - |
| body | - |
| headers | - |
| returns | The book object |
| status codes | `200` Success, `400` Invalid id, `404` Book not found |

### POST /books

| Field | Value |
|---|---|
| url | `/books` |
| method | POST |
| description | Adds a new book |
| permissions | Admin |
| parameters | - |
| optional parameters | `categories` (array of strings), `author` (object: `name`, `phone` in the format `05X-XXXXXXX`, `email`) |
| body | `name` (string, 2-100 characters), `price` (number, 0 or more) |
| headers | `Authorization: Bearer <token>`, `Content-Type: application/json` |
| returns | The created book |
| status codes | `201` Created, `400` Invalid data, `401` Missing or invalid token, `403` Not an admin |

### PUT /books/:id

| Field | Value |
|---|---|
| url | `/books/:id` |
| method | PUT |
| description | Updates a book. Only the fields that should change need to be sent |
| permissions | Admin |
| parameters | `id` (path) - the book id |
| optional parameters | `name`, `price`, `categories`, `author` (same rules as when adding a book) |
| body | The fields to update, at least one |
| headers | `Authorization: Bearer <token>`, `Content-Type: application/json` |
| returns | The updated book |
| status codes | `200` Success, `400` Invalid data or id, `401` Missing or invalid token, `403` Not an admin, `404` Book not found |

### DELETE /books/:id

| Field | Value |
|---|---|
| url | `/books/:id` |
| method | DELETE |
| description | Deletes a book |
| permissions | Admin |
| parameters | `id` (path) - the book id |
| optional parameters | - |
| body | - |
| headers | `Authorization: Bearer <token>` |
| returns | `{ "message": "...", "book": {...} }` |
| status codes | `200` Deleted, `400` Invalid id, `401` Missing or invalid token, `403` Not an admin, `404` Book not found |

### PATCH /books/:id/borrow

| Field | Value |
|---|---|
| url | `/books/:id/borrow` |
| method | PATCH |
| description | Borrows a book. A book that is already borrowed cannot be borrowed again |
| permissions | Logged-in user |
| parameters | `id` (path) - the book id |
| optional parameters | - |
| body | - |
| headers | `Authorization: Bearer <token>` |
| returns | The book, with `isBorrowed: true` and `borrowDate` |
| status codes | `200` Borrowed, `400` Invalid id / book already borrowed, `401` Missing or invalid token, `404` Book not found |

### PATCH /books/:id/return

| Field | Value |
|---|---|
| url | `/books/:id/return` |
| method | PATCH |
| description | Returns a borrowed book |
| permissions | Logged-in user |
| parameters | `id` (path) - the book id |
| optional parameters | - |
| body | - |
| headers | `Authorization: Bearer <token>` |
| returns | The book, with `isBorrowed: false` and `borrowDate: null` |
| status codes | `200` Returned, `400` Invalid id / book is not borrowed, `401` Missing or invalid token, `404` Book not found |

### PATCH /books/:id/image

| Field | Value |
|---|---|
| url | `/books/:id/image` |
| method | PATCH |
| description | Uploads an image for a book. The image is saved in `public/images` and is available at `/images/<file name>` |
| permissions | Admin |
| parameters | `id` (path) - the book id |
| optional parameters | - |
| body | `multipart/form-data` with a field named `image`: an image file only, up to 1MB |
| headers | `Authorization: Bearer <token>` |
| returns | The book, with the image path in `image` |
| status codes | `200` Uploaded, `400` No file / not an image / file larger than 1MB / wrong field name / invalid id, `401` Missing or invalid token, `403` Not an admin, `404` Book not found |

Example request body for adding a book:

```json
{
  "name": "My First Cookbook",
  "price": 50,
  "categories": ["Cooking", "Children"],
  "author": { "name": "Author Name", "phone": "050-1234567", "email": "author@gmail.com" }
}
```

---

## Detailed Documentation - Users

### GET /users

| Field | Value |
|---|---|
| url | `/users` |
| method | GET |
| description | Returns all users |
| permissions | Admin |
| parameters | - |
| optional parameters | - |
| body | - |
| headers | `Authorization: Bearer <token>` |
| returns | An array of users (without passwords) |
| status codes | `200` Success, `401` Missing or invalid token, `403` Not an admin |

### POST /users/signup

| Field | Value |
|---|---|
| url | `/users/signup` |
| method | POST |
| description | Signs up a new user. The password is stored hashed, and the user always gets the `user` role |
| permissions | Everyone |
| parameters | - |
| optional parameters | `phone` (format `05X-XXXXXXX`) |
| body | `name` (string, 2-50 characters), `email` (valid email, unique), `password` (4-30 characters) |
| headers | `Content-Type: application/json` |
| returns | `{ "user": {...}, "token": "..." }` (the user is returned without the password) |
| status codes | `201` Created, `400` Invalid data, `409` Email already exists |

### POST /users/login

| Field | Value |
|---|---|
| url | `/users/login` |
| method | POST |
| description | Logs in with email and password and returns a token |
| permissions | Everyone |
| parameters | - |
| optional parameters | - |
| body | `email`, `password` |
| headers | `Content-Type: application/json` |
| returns | `{ "user": {...}, "token": "..." }` |
| status codes | `200` Login successful, `400` Invalid data, `401` Wrong email or password |

### GET /users/:id

| Field | Value |
|---|---|
| url | `/users/:id` |
| method | GET |
| description | Returns a single user by id |
| permissions | Self or admin |
| parameters | `id` (path) - the user id |
| optional parameters | - |
| body | - |
| headers | `Authorization: Bearer <token>` |
| returns | The user object (without the password) |
| status codes | `200` Success, `400` Invalid id, `401` Missing or invalid token, `403` Not allowed, `404` User not found |

### PUT /users/:id

| Field | Value |
|---|---|
| url | `/users/:id` |
| method | PUT |
| description | Updates a user. Only the fields that should change need to be sent. The password and the role cannot be changed through this route |
| permissions | Self or admin |
| parameters | `id` (path) - the user id |
| optional parameters | `name`, `email`, `phone` |
| body | The fields to update, at least one. Sending `password` or `role` returns an error |
| headers | `Authorization: Bearer <token>`, `Content-Type: application/json` |
| returns | The updated user object (without the password) |
| status codes | `200` Success, `400` Invalid data, `401` Missing or invalid token, `403` Not allowed, `404` User not found, `409` Email already exists |

### DELETE /users/:id

| Field | Value |
|---|---|
| url | `/users/:id` |
| method | DELETE |
| description | Deletes a user |
| permissions | Self or admin |
| parameters | `id` (path) - the user id |
| optional parameters | - |
| body | - |
| headers | `Authorization: Bearer <token>` |
| returns | `{ "message": "..." }` |
| status codes | `200` Deleted, `400` Invalid id, `401` Missing or invalid token, `403` Not allowed, `404` User not found |

Example request body for sign-up:

```json
{ "name": "Sara", "email": "sara@gmail.com", "phone": "050-1234567", "password": "1234" }
```

---

## Static Files

### GET /images/...

Serves the book images from the `public/images` folder.

| Field | Value |
|---|---|
| permissions | Everyone |
| returns | The requested image |
| status codes | `200` Success, `404` File not found |