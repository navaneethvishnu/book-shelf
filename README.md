# Book Shelf — Express Authentication & Book Management

An Express + TypeScript MVC web application with JWT authentication, MongoDB (Mongoose), and image uploads (Multer).

## Tech Stack

- **Runtime / Framework:** Node.js, Express 5, TypeScript
- **Database:** MongoDB with Mongoose
- **Authentication:** `bcrypt` password hashing + `jsonwebtoken` (JWT)
- **File Uploads:** `multer` (images up to 2MB stored in `public/image`)

## Project Structure

```text
├── config/          # Environment, database, and multer configuration
├── controllers/     # Auth, book, health, and page controllers
├── middleware/      # JWT authentication and error-handling middleware
├── models/          # Mongoose schemas (User, Book)
├── public/          # Static assets and uploaded book cover images (public/image)
├── routes/          # Page routes (routes/index.ts) and API routes (routes/api.ts)
├── types/           # TypeScript interfaces and Express Request augmentation
├── utils/           # Token and validation helpers
├── views/           # HTML pages (home, register, login, profile, add-book)
├── app.ts           # Express app setup
└── server.ts        # Server entry point
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGO_URI=mongodb://127.0.0.1:27017/express_authentication
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=1d
   ```

3. Run in development mode (with `nodemon` + `tsx`):
   ```bash
   npm run dev
   ```

4. Build and run for production:
   ```bash
   npm run build
   npm start
   ```

## Scripts

- `npm run dev` — Start development server with `nodemon` and `tsx`
- `npm run build` — Compile TypeScript to `dist/` and copy `views/` and `public/`
- `npm start` — Run the compiled server (`node dist/server.js`)
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)

## Routes

### Pages
- `GET /` — Home page (displays all books)
- `GET /health` — Server health check
- `GET /signup` — User registration page
- `GET /login` — User login page
- `GET /profile` — User profile and personal book management page
- `GET /add-book` — Add new book page

### API (`/api`)
- `POST /api/signup` — Register a new user (`@gmail.com` validation, returns JWT)
- `POST /api/login` — Authenticate an existing user (returns JWT)
- `GET /api/profile` — Get logged-in user details *(requires Bearer token)*
- `GET /api/books` — Get all books
- `GET /api/user/books` — Get books created by the logged-in user *(requires Bearer token)*
- `POST /api/add-book` — Create a new book with cover image upload *(requires Bearer token)*
- `PUT /api/books/:id` — Update a book owned by the logged-in user *(requires Bearer token)*
- `DELETE /api/books/:id` — Delete a book and its cover image *(requires Bearer token)*
