# Chatbot Widget

A modern, professional React chatbot widget that can be embedded on any website.

## Features

- ✨ Modern, clean UI with gradient design
- 💬 Message bubbles (user: blue/right, bot: gray/left)
- ⌨️ Input field with send button
- 📱 Fully responsive (mobile-friendly)
- 🔄 Auto-scrolls to latest messages
- ⏳ Typing indicator animation
- 🎨 Minimalist, professional design
- 🔌 Easy to embed on any website

## Quick Start

### Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see the chatbot in action.

### Build for Production

```bash
npm run build
```

This creates a `dist` folder with the compiled widget.

## Embedding on Your Website

### Option 1: Direct Integration (React Projects)

```jsx
import ChatbotWidget from './ChatbotWidget';

function App() {
  return <ChatbotWidget botName="Business Assistant" />;
}
```

### Option 2: Standalone Widget (Any Website)

After building, include in your HTML:

```html
<div id="chatbot-root"></div>
<script src="path/to/dist/chatbot-widget.umd.js"></script>
```

### Option 3: Wix/WordPress/Custom Sites

1. Build the project: `npm run build`
2. Upload `dist/chatbot-widget.umd.js` to your hosting
3. Add this code to your site's HTML:

```html
<div id="chatbot-root"></div>
<script src="https://your-domain.com/chatbot-widget.umd.js"></script>
```

## Customization

### Change Bot Name

```jsx
<ChatbotWidget botName="Your Business Name" />
```

### Connect to Your API

Modify the `handleSend` function in `ChatbotWidget.jsx`:

```javascript
const handleSend = async () => {
  // ... existing code ...
  
  // Replace the setTimeout with your API call
  try {
    const response = await fetch('https://your-api.com/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: inputValue })
    });
    const data = await response.json();
    
    const botMessage = {
      id: Date.now() + 1,
      text: data.response,
      sender: 'bot',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, botMessage]);
  } catch (error) {
    console.error('API Error:', error);
  } finally {
    setIsTyping(false);
  }
};
```

### Customize Colors

Edit `src/styles.css` to change the gradient colors:

```css
background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
```

## Project Structure

```
chatbot-widget/
├── src/
│   ├── ChatbotWidget.jsx    # Main component
│   ├── main.jsx              # Entry point
│   └── styles.css            # Styles
├── index.html                # Dev HTML
├── package.json
├── vite.config.js
└── README.md
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

MIT
