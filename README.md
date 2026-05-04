# MediGuide AI Health Assistant

MediGuide is now a full-stack health assistant project with:

- A patient-facing landing page inspired by modern health assistant products
- An Express backend
- MongoDB session storage
- Saved user login and chat sessions
- Voice input and voice output
- Symptom guidance with precautions, home-care ideas, and red-flag warnings

## Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: MongoDB with Mongoose

## Project Structure

- `index.html` - landing page and in-app dashboard layout
- `styles.css` - full UI styling
- `script.js` - frontend logic and API integration
- `server.js` - Express server and API routes
- `models/` - MongoDB schemas
- `data/diseaseKnowledge.js` - backend health guidance content
- `.env.example` - environment variables template

## API Endpoints

- `GET /api/health` - backend and database status
- `GET /api/resources` - trusted medicine and health links
- `POST /api/auth/login` - create or reuse a patient user and session
- `POST /api/chat/query` - process symptom guidance and save messages
- `GET /api/sessions/:sessionId` - fetch saved session data

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example`:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/mediguide
```

3. Make sure MongoDB is running locally.

4. Start the app:

```bash
npm start
```

5. Open:

```text
http://localhost:3000
```

## Important Note

This project is for educational guidance only. It does not provide official diagnosis, prescriptions, or guaranteed treatment plans. It should not be used as a substitute for qualified medical care, especially in urgent situations.
