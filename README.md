# Task Manager — Frontend scaffold

This is a minimal React + Vite frontend scaffold for the Task Management app.

Run locally:

```bash
npm install
npm run dev
```

The frontend expects the API at `http://localhost:5000/api/v1` by default. You can override the API base URL with an environment variable using `.env`:

```bash
# .env
VITE_API_URL=http://localhost:5000/api/v1
```

See `src/api/axios.js` for how the frontend reads `VITE_API_URL`.

Make sure your backend is running (and CORS enabled) before starting the frontend.
