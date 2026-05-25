# Professional Full-Stack Developer Portfolio

A premium, dark, responsive full-stack developer portfolio built with **React.js**, **React Router**, **plain CSS**, **Framer Motion**, **React Icons**, **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, and **JWT authentication**.

## Features

### Public Portfolio
- Modern dark UI with glassmorphism
- Sticky responsive navbar
- Animated hero section with typing animation
- About page
- Skills section
- Dynamic projects fetched from MongoDB
- Functional contact form that stores messages in MongoDB
- Scroll-to-top button
- Loading states, hover interactions, and smooth transitions
- Fully responsive Flexbox/Grid layouts

### Protected Admin Dashboard
- JWT admin login
- Protected React route
- Backend authentication middleware
- Add projects
- Edit projects
- Delete projects
- Upload project image as a base64 data URL
- View contact messages

### Backend REST APIs
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/projects`
- `GET /api/projects/:id`
- `POST /api/projects` protected
- `PUT /api/projects/:id` protected
- `DELETE /api/projects/:id` protected
- `POST /api/messages`
- `GET /api/messages` protected
- `DELETE /api/messages/:id` protected

## Folder Structure

```txt
full-stack-developer-portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── .env.example
│   ├── index.html
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── package.json
└── README.md
```

## Installation

### 1. Install dependencies

From the root folder:

```bash
npm install
npm run install:all
```

Or install separately:

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment variables

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/developer_portfolio
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Portfolio Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=ChangeMe123!
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed admin user and sample projects

Make sure MongoDB is running locally or use MongoDB Atlas, then run:

```bash
cd backend
npm run seed
```

Default seed credentials use the values from `backend/.env`.

### 4. Run the app locally

Run both frontend and backend from the root folder:

```bash
npm run dev
```

Or run separately:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`
Admin login: `http://localhost:5173/admin/login`

## MongoDB Atlas Setup

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Add your IP address to Network Access, or use `0.0.0.0/0` for deployment testing.
4. Copy your connection string.
5. Set `MONGO_URI` in Render to your Atlas URI.

Example:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/developer_portfolio?retryWrites=true&w=majority
```

## Deployment

### Frontend on Vercel

- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable:

```env
VITE_API_URL=https://your-render-api.onrender.com/api
```

### Backend on Render

- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Environment variables:

```env
PORT=5000
NODE_ENV=production
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=https://your-vercel-app.vercel.app
ADMIN_NAME=Portfolio Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=ChangeMe123!
```

After deployment, run the seed script once from a local terminal against your production `MONGO_URI`, or create the admin user manually in the database.

## Security Notes

- Passwords are hashed with bcryptjs before saving.
- JWT tokens are required for admin routes.
- The backend validates authorization headers with middleware.
- Keep `JWT_SECRET`, MongoDB credentials, and admin credentials private.
- Use HTTPS in production.
- Image upload is stored as a base64 data URL to avoid adding non-requested storage services. For large production apps, use dedicated cloud storage.
