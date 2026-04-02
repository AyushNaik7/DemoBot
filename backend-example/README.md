# Chatbot Backend API

Simple Express.js backend for the chatbot widget.

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Start server:
```bash
npm run dev
```

Server runs on `http://localhost:3000`

## API Endpoints

### POST /api/chat
Send a message and get bot response.

Request:
```json
{
  "message": "Hello",
  "conversationId": "optional_id",
  "userEmail": "optional@email.com"
}
```

Response:
```json
{
  "success": true,
  "response": "Bot response text",
  "conversationId": "conv_1234567890",
  "messageCount": 2
}
```

### GET /api/health
Health check endpoint.

## Deploy

See WIX_INTEGRATION_GUIDE.md for deployment instructions.
