# Complete Wix Integration Guide

This guide walks you through connecting your chatbot widget to a Wix website with a custom backend API.

## Table of Contents
1. [Build the Chatbot Widget](#step-1-build-the-chatbot-widget)
2. [Create Backend API](#step-2-create-backend-api)
3. [Deploy Backend API](#step-3-deploy-backend-api)
4. [Upload Widget to Hosting](#step-4-upload-widget-to-hosting)
5. [Add to Wix Website](#step-5-add-to-wix-website)
6. [Testing](#step-6-testing)

---

## Step 1: Build the Chatbot Widget

### 1.1 Install Dependencies

```bash
npm install
```

### 1.2 Configure API Endpoint

Open `src/ChatbotWidget.jsx` and update the API endpoint:

```javascript
const API_ENDPOINT = 'https://your-api-domain.com/api/chat';
```

### 1.3 Build for Production

```bash
npm run build
```

This creates a `dist` folder with these files:
- `chatbot-widget.umd.js` (your widget)
- `style.css` (styles)

---

## Step 2: Create Backend API

You have several options for your backend:

### Option A: Node.js/Express API (Recommended)

Create a new folder for your backend:

```bash
mkdir chatbot-backend
cd chatbot-backend
npm init -y
npm install express cors dotenv
```

Create `server.js`:

```javascript
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationId } = req.body;
    
    // Your chatbot logic here
    // This is where you'd integrate with OpenAI, Dialogflow, etc.
    const botResponse = await generateBotResponse(message);
    
    res.json({
      success: true,
      response: botResponse,
      conversationId: conversationId || Date.now().toString()
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message'
    });
  }
});

// Simple response generator (replace with your AI logic)
async function generateBotResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  // Business hours
  if (lowerMessage.includes('hours') || lowerMessage.includes('open')) {
    return "We're open Monday-Friday 9AM-6PM, Saturday 10AM-4PM. Closed Sundays.";
  }
  
  // Contact info
  if (lowerMessage.includes('contact') || lowerMessage.includes('phone')) {
    return "You can reach us at (555) 123-4567 or email info@yourbusiness.com";
  }
  
  // Location
  if (lowerMessage.includes('location') || lowerMessage.includes('address')) {
    return "We're located at 123 Main Street, Your City, ST 12345";
  }
  
  // Services
  if (lowerMessage.includes('service') || lowerMessage.includes('offer')) {
    return "We offer a wide range of services including consultation, support, and custom solutions. What specific service are you interested in?";
  }
  
  // Pricing
  if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
    return "Our pricing varies based on your needs. Would you like to schedule a free consultation to discuss your requirements?";
  }
  
  // Default response
  return "Thanks for your message! How can I help you today? You can ask about our hours, services, location, or pricing.";
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Option B: Integrate with OpenAI

Install OpenAI SDK:

```bash
npm install openai
```

Update `server.js`:

```javascript
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function generateBotResponse(message) {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a helpful business assistant. Be friendly, professional, and concise. Help customers with inquiries about business hours, services, pricing, and contact information."
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 150,
      temperature: 0.7
    });
    
    return completion.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI Error:', error);
    return "I apologize, but I'm having trouble processing your request. Please try again or contact us directly.";
  }
}
```

Create `.env` file:

```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
```

### Option C: Use Wix Backend (Velo)

If you want to keep everything on Wix, you can use Wix Velo (formerly Corvid):

1. Enable Velo in your Wix site (Dev Mode)
2. Create a new backend file: `backend/http-functions.js`

```javascript
import { ok, badRequest, serverError } from 'wix-http-functions';

export async function post_chat(request) {
  try {
    const body = await request.body.json();
    const { message } = body;
    
    // Your chatbot logic
    const response = generateResponse(message);
    
    return ok({
      body: JSON.stringify({
        success: true,
        response: response
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    return serverError({
      body: JSON.stringify({
        success: false,
        error: error.message
      })
    });
  }
}

function generateResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hours')) {
    return "We're open Monday-Friday 9AM-6PM!";
  }
  
  if (lowerMessage.includes('contact')) {
    return "You can reach us at (555) 123-4567";
  }
  
  return "Thanks for your message! How can I help you?";
}
```

Your API endpoint will be: `https://yoursite.com/_functions/chat`

---

## Step 3: Deploy Backend API

### Option A: Deploy to Heroku (Free Tier Available)

1. Install Heroku CLI:
```bash
npm install -g heroku
```

2. Login and create app:
```bash
heroku login
heroku create your-chatbot-api
```

3. Add Procfile:
```
web: node server.js
```

4. Deploy:
```bash
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

5. Set environment variables:
```bash
heroku config:set OPENAI_API_KEY=your_key_here
```

Your API URL: `https://your-chatbot-api.herokuapp.com/api/chat`

### Option B: Deploy to Vercel (Recommended - Free)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
```

3. Deploy:
```bash
vercel
```

Your API URL: `https://your-project.vercel.app/api/chat`

### Option C: Deploy to Railway (Easy & Free)

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Connect your repository
4. Add environment variables in Railway dashboard
5. Deploy automatically

Your API URL: `https://your-project.railway.app/api/chat`

---

## Step 4: Upload Widget to Hosting

You need to host your built widget files. Several options:

### Option A: GitHub Pages (Free)

1. Create a new repository on GitHub
2. Upload your `dist` folder contents
3. Enable GitHub Pages in repository settings
4. Your widget URL: `https://yourusername.github.io/chatbot-widget/chatbot-widget.umd.js`

### Option B: Netlify (Free)

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your `dist` folder
3. Your widget URL: `https://your-site.netlify.app/chatbot-widget.umd.js`

### Option C: Cloudflare Pages (Free)

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Upload your `dist` folder
3. Your widget URL: `https://your-site.pages.dev/chatbot-widget.umd.js`

### Option D: Use Wix Media Manager

1. In Wix Editor, go to Media Manager
2. Upload `chatbot-widget.umd.js`
3. Get the file URL from Wix

---

## Step 5: Add to Wix Website

### Method 1: Using Custom Code (Recommended)

1. Open your Wix Editor
2. Click on "Settings" (gear icon) in the left sidebar
3. Go to "Custom Code" under "Advanced"
4. Click "Add Custom Code"
5. Paste this code:

```html
<div id="chatbot-root"></div>
<script>
  // Load React and ReactDOM from CDN
  (function() {
    // Load React
    var reactScript = document.createElement('script');
    reactScript.src = 'https://unpkg.com/react@18/umd/react.production.min.js';
    reactScript.crossOrigin = 'anonymous';
    
    // Load ReactDOM
    var reactDOMScript = document.createElement('script');
    reactDOMScript.src = 'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js';
    reactDOMScript.crossOrigin = 'anonymous';
    
    // Load your chatbot widget
    var chatbotScript = document.createElement('script');
    chatbotScript.src = 'https://YOUR-HOSTING-URL/chatbot-widget.umd.js';
    
    // Load in sequence
    document.head.appendChild(reactScript);
    reactScript.onload = function() {
      document.head.appendChild(reactDOMScript);
      reactDOMScript.onload = function() {
        document.head.appendChild(chatbotScript);
      };
    };
  })();
</script>
```

6. Set "Load code on": "All pages"
7. Place code in: "Body - end"
8. Click "Apply"

### Method 2: Using HTML Embed Element

1. In Wix Editor, click "Add" (+)
2. Go to "Embed" → "HTML iframe"
3. Click "Enter Code"
4. Paste this code:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { margin: 0; padding: 0; }
  </style>
</head>
<body>
  <div id="chatbot-root"></div>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://YOUR-HOSTING-URL/chatbot-widget.umd.js"></script>
</body>
</html>
```

5. Adjust the iframe size to fit your needs

### Method 3: Using Velo (Advanced)

1. Enable Dev Mode in Wix
2. Add an HTML element to your page
3. In the code panel, add:

```javascript
$w.onReady(function () {
  // Load chatbot widget
  $w('#html1').postMessage({
    action: 'loadChatbot',
    apiUrl: 'https://your-api-url.com/api/chat'
  });
});
```

---

## Step 6: Testing

### Test Your API

Use curl or Postman:

```bash
curl -X POST https://your-api-url.com/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello"}'
```

Expected response:
```json
{
  "success": true,
  "response": "Thanks for your message! How can I help you?",
  "conversationId": "1234567890"
}
```

### Test on Wix

1. Publish your Wix site
2. Open the published site in a browser
3. Look for the chatbot toggle button in bottom-right
4. Click to open and send a test message
5. Check browser console (F12) for any errors

### Common Issues & Solutions

**Issue: Chatbot doesn't appear**
- Check browser console for errors
- Verify script URLs are correct and accessible
- Make sure React CDN scripts load before your widget

**Issue: API calls fail (CORS error)**
- Add CORS headers to your backend:
```javascript
app.use(cors({
  origin: ['https://yoursite.wixsite.com', 'https://www.yoursite.com'],
  credentials: true
}));
```

**Issue: Chatbot appears but doesn't respond**
- Check Network tab in browser DevTools
- Verify API endpoint is correct in ChatbotWidget.jsx
- Check API server logs for errors

**Issue: Styling looks broken**
- Make sure styles.css is loaded
- Check for CSS conflicts with Wix theme
- Add `!important` to critical styles if needed

---

## Advanced Customization

### Add Conversation History

Update `ChatbotWidget.jsx`:

```javascript
const [conversationId, setConversationId] = useState(null);

const handleSend = async () => {
  // ... existing code ...
  
  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      message: inputValue,
      conversationId: conversationId 
    })
  });
  
  const data = await response.json();
  if (data.conversationId) {
    setConversationId(data.conversationId);
  }
};
```

### Add User Authentication

```javascript
const handleSend = async () => {
  const userEmail = await getCurrentUserEmail(); // Your Wix function
  
  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({ 
      message: inputValue,
      userEmail: userEmail
    })
  });
};
```

### Save Conversations to Database

Backend example with MongoDB:

```javascript
const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  conversationId: String,
  messages: [{
    sender: String,
    text: String,
    timestamp: Date
  }],
  userEmail: String,
  createdAt: { type: Date, default: Date.now }
});

const Conversation = mongoose.model('Conversation', conversationSchema);

app.post('/api/chat', async (req, res) => {
  const { message, conversationId, userEmail } = req.body;
  
  // Save message to database
  await Conversation.findOneAndUpdate(
    { conversationId },
    {
      $push: {
        messages: {
          sender: 'user',
          text: message,
          timestamp: new Date()
        }
      },
      userEmail
    },
    { upsert: true }
  );
  
  // Generate response and save it too
  const botResponse = await generateBotResponse(message);
  
  await Conversation.findOneAndUpdate(
    { conversationId },
    {
      $push: {
        messages: {
          sender: 'bot',
          text: botResponse,
          timestamp: new Date()
        }
      }
    }
  );
  
  res.json({ success: true, response: botResponse, conversationId });
});
```

---

## Cost Estimates

### Free Tier Options:
- Vercel: Free (Hobby plan)
- Railway: $5/month credit free
- Netlify: Free (100GB bandwidth)
- GitHub Pages: Free
- Heroku: Free tier discontinued, starts at $7/month

### With OpenAI:
- GPT-3.5-Turbo: ~$0.002 per 1K tokens
- 1000 conversations ≈ $2-5/month

### Recommended Stack (Free):
- Frontend Hosting: Netlify (free)
- Backend API: Vercel (free)
- Database: MongoDB Atlas (free tier)
- AI: OpenAI GPT-3.5 (pay-as-you-go)

---

## Next Steps

1. Build your widget: `npm run build`
2. Set up your backend API
3. Deploy backend to Vercel/Railway
4. Upload widget to Netlify/GitHub Pages
5. Add to Wix using Custom Code
6. Test thoroughly
7. Monitor usage and costs

Need help? Check the troubleshooting section or reach out!
