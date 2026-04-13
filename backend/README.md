# Node.js Backend Setup

This folder (`backend/`) contains a full Node.js + Express + MongoDB backend for your portfolio.

## Structure
- **server.js**: Entry point of the server.
- **models/**: Database schemas (User, Project, Experience, etc.).
- **routes/**: API endpoints (Auth, Admin, Contact).
- **.env**: Configuration file (Database URL, Secrets).

## How to Run

1. **Navigate to the backend folder:**
   ```bash
   cd backend
   ```

2. **Install Dependencies (already installed):**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   - Open `.env` file.
   - Update `MONGODB_URI` with your actual MongoDB connection string (from MongoDB Atlas).
   - Update `JWT_SECRET` with a secure random string.

4. **Start the Server:**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`.

## API Endpoints

- **Auth:**
  - `POST /api/auth/register` - Register a new user
  - `POST /api/auth/login` - Login

- **Admin (Protected):**
  - `POST /api/admin/projects` - Add Project
  - `GET /api/admin/projects` - Get Projects
  - ... (similar for Experience, Education, Skills, Blogs)

- **Contact:**
  - `POST /api/contact` - Submit contact form

## connecting Frontend

To connect your React frontend to this backend, you will need to replace the `localStorage` logic in your React components with `fetch` or `axios` calls to `http://localhost:5000/api/...`.
