# Quick Start Guide - 15 Minutes to Live Chatbot

## Step 1: Build the Widget (2 minutes)

```bash
npm install
npm run build
```

This creates a `dist` folder with your chatbot files.

## Step 2: Deploy Backend API (5 minutes)

### Option A: Deploy to Vercel (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign up
2. Install Vercel CLI:
```bash
npm install -g vercel
```

3. Navigate to backend folder and deploy:
```bash
cd backend-example
vercel
```

4. Copy your API URL (e.g., `https://your-project.vercel.app`)

### Option B: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Upload the `backend-example` folder
4. Copy your API URL

## Step 3: Update Widget with API URL (1 minute)

Open `src/ChatbotWidget.jsx` and replace:

```javascript
const API_ENDPOINT = 'https://your-api-domain.com/api/chat';
```

With your actual API URL:

```javascript
const API_ENDPOINT = 'https://your-project.vercel.app/api/chat';
```

Rebuild:
```bash
npm run build
```

## Step 4: Host Widget Files (3 minutes)

### Option A: Netlify Drop

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your `dist` folder
3. Copy the URL (e.g., `https://your-site.netlify.app`)

### Option B: GitHub Pages

```bash
git init
git add dist
git commit -m "Deploy chatbot"
git push origin main
```

Enable GitHub Pages in repo settings.

## Step 5: Add to Wix (4 minutes)

1. Open Wix Editor
2. Click Settings → Custom Code
3. Add this code:

```html
<div id="chatbot-root"></div>
<script>
(function() {
  var reactScript = document.createElement('script');
  reactScript.src = 'https://unpkg.com/react@18/umd/react.production.min.js';
  reactScript.crossOrigin = 'anonymous';
  
  var reactDOMScript = document.createElement('script');
  reactDOMScript.src = 'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js';
  reactDOMScript.crossOrigin = 'anonymous';
  
  var chatbotScript = document.createElement('script');
  chatbotScript.src = 'https://YOUR-NETLIFY-URL/chatbot-widget.umd.js';
  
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

4. Replace `YOUR-NETLIFY-URL` with your actual URL
5. Set "Load on: All pages"
6. Place in "Body - end"
7. Click Apply

## Done! 🎉

Publish your Wix site and test the chatbot.

## Troubleshooting

**Chatbot doesn't appear?**
- Check browser console (F12) for errors
- Verify all URLs are correct

**API not responding?**
- Test API: `curl -X POST https://your-api.com/api/chat -H "Content-Type: application/json" -d '{"message":"test"}'`
- Check CORS settings in backend

**Need help?** See WIX_INTEGRATION_GUIDE.md for detailed instructions.
