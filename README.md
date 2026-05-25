# ColdCraft — AI Cold Email Generator

A full-stack AI-powered cold email generator built with React, Node.js, and Groq AI. Generate personalized, conversion-focused cold emails in seconds — completely free.

![ColdCraft](https://img.shields.io/badge/AI-Groq%20%2B%20Llama%203.3-purple?style=for-the-badge)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue?style=for-the-badge)
![Node](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen?style=for-the-badge)

---

## Features

- AI-generated personalized cold emails using Groq + Llama 3.3
- 5 tone options — Professional, Friendly, Bold, Casual, Persuasive
- Copy subject and body separately with one click
- Email history saved to MongoDB
- Beautiful dark purple UI
- Completely free to use

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router |
| Backend | Node.js, Express |
| AI | Groq API (Llama 3.3 70B) |
| Database | MongoDB + Mongoose |
| Styling | Custom CSS (no framework) |

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB installed and running
- Groq API key (free at [console.groq.com](https://console.groq.com))

---

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/ai-cold-email-generator.git
cd ai-cold-email-generator
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```
PORT=5000
GROQ_API_KEY=your_groq_api_key_here
MONGODB_URI=mongodb://localhost:27017/cold-email-generator
```

Start the backend:

```bash
npm run dev
```

You should see:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
```

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Visit **http://localhost:5173**

---

## Project Structure

```
ai-cold-email-generator/
├── backend/
│   ├── controllers/
│   │   └── emailController.js
│   ├── middleware/
│   │   └── rateLimiter.js
│   ├── models/
│   │   └── Email.js
│   ├── routes/
│   │   ├── emailRoutes.js
│   │   └── historyRoutes.js
│   ├── services/
│   │   └── claudeService.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmailForm.jsx
│   │   │   ├── EmailPreview.jsx
│   │   │   ├── HistoryPanel.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ToneSelector.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── History.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## How to Get a Free Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up with your Google account
3. Click **API Keys** → **Create API Key**
4. Copy and paste into `backend/.env`

Groq is completely free with generous limits — no credit card required.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/email/generate` | Generate a cold email |
| GET | `/api/history` | Get all saved emails |
| GET | `/api/history/:id` | Get single email |
| DELETE | `/api/history/:id` | Delete single email |
| GET | `/api/health` | Health check |

---

## License

MIT — free to use and modify.
