# AlertCart – Price Drop Notifier

AlertCart is a price tracking application for Amazon and Flipkart that alerts you when prices drop. It is split into a **Frontend** client dashboard and a **Backend** REST API.

## Project Structure

```
alertcart/
├── backend/                  # Node.js + Express API server & cron price checker
│   ├── config/               # Database connection configuration
│   ├── controllers/          # Request handlers
│   ├── models/               # MongoDB models (Mongoose)
│   ├── routes/               # API endpoint routes
│   ├── services/             # Email alerts and price scraping service logic
│   ├── server.js             # API entrypoint
│   ├── package.json          # Backend dependencies and scripts
│   └── .env                  # Backend environment variables
└── frontend/                 # Client dashboard application
    ├── css/                  # Styling (style.css)
    ├── js/                   # Interaction logic (app.js)
    ├── index.html            # Main dashboard HTML
    └── package.json          # Frontend packages (Vite dev server)
```

---

## Local Development Setup

To run the application locally, make sure you have **Node.js** and **MongoDB** installed on your machine.

### 1. Start MongoDB Database
Ensure your local MongoDB instance is running on the default port `27017`.

### 2. Run the Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure your environment variables in `.env` (copy from `.env.example` if it doesn't exist). Ensure the database URI is set to:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/alertcart
   ```
4. Run the backend server (runs on `http://localhost:3000` with nodemon):
   ```bash
   npm run dev
   ```

### 3. Run the Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies (Vite):
   ```bash
   npm install
   ```
3. Run the frontend development server:
   ```bash
   npm run dev
   ```
4. Access the web dashboard at `http://localhost:5173/`. It will automatically communicate with the backend API at `http://localhost:3000`.
