# Bingo API Server

This is the backend server for the Bingo application that provides question and answer validation APIs.

## Setup

1. Install dependencies:
```bash
npm install express cors
```

2. Start the server:
```bash
npm run server
# or
node server/server.js
```

The server will run on `http://localhost:5000`

## API Endpoints

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "success": true,
  "message": "Bingo API server is running",
  "timestamp": "2025-10-16T02:38:15.093Z"
}
```

### GET /api/getquestion/:number
Get a question for a specific number (1-24).

**Parameters:**
- `number` (path): Question number (1-24)

**Response:**
```json
{
  "success": true,
  "data": {
    "number": 1,
    "question": "What is the capital of France?"
  }
}
```

### POST /api/validateanswer
Validate an answer for a specific question.

**Request Body:**
```json
{
  "number": 1,
  "answer": "Paris"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "isCorrect": true,
    "correctAnswer": "Paris"
  }
}
```

## Questions Data

Questions are stored in `questions.json` and can be easily modified to add new questions or update existing ones.

## Development

To run both frontend and backend together:
```bash
npm run dev
```

This will start both the React frontend (port 3000) and the API server (port 5000) concurrently.

