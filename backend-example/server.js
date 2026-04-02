const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: '*', // In production, replace with your Wix domain
  credentials: true
}));
app.use(express.json());

// Store conversations in memory (use database in production)
const conversations = new Map();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Main chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationId, userEmail } = req.body;
    
    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Message is required'
      });
    }
    
    // Generate or use existing conversation ID
    const convId = conversationId || `conv_${Date.now()}`;
    
    // Get or create conversation history
    if (!conversations.has(convId)) {
      conversations.set(convId, []);
    }
    
    const history = conversations.get(convId);
    
    // Add user message to history
    history.push({
      sender: 'user',
      text: message,
      timestamp: new Date()
    });
    
    // Generate bot response
    const botResponse = await generateBotResponse(message, history);
    
    // Add bot response to history
    history.push({
      sender: 'bot',
      text: botResponse,
      timestamp: new Date()
    });
    
    // Keep only last 20 messages to prevent memory issues
    if (history.length > 20) {
      history.splice(0, history.length - 20);
    }
    
    res.json({
      success: true,
      response: botResponse,
      conversationId: convId,
      messageCount: history.length
    });
    
  } catch (error) {
    console.error('Error processing chat:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message',
      message: error.message
    });
  }
});

// Get conversation history
app.get('/api/conversation/:id', (req, res) => {
  const { id } = req.params;
  const history = conversations.get(id);
  
  if (!history) {
    return res.status(404).json({
      success: false,
      error: 'Conversation not found'
    });
  }
  
  res.json({
    success: true,
    conversationId: id,
    messages: history
  });
});

// Clear conversation
app.delete('/api/conversation/:id', (req, res) => {
  const { id } = req.params;
  conversations.delete(id);
  
  res.json({
    success: true,
    message: 'Conversation cleared'
  });
});

/**
 * Generate bot response based on user message
 * Replace this with your AI integration (OpenAI, Dialogflow, etc.)
 */
async function generateBotResponse(message, history = []) {
  const lowerMessage = message.toLowerCase();
  
  // Greeting
  if (lowerMessage.match(/^(hi|hello|hey|good morning|good afternoon)/)) {
    return "Hello! Welcome to our business. How can I assist you today?";
  }
  
  // Business hours
  if (lowerMessage.includes('hours') || lowerMessage.includes('open') || lowerMessage.includes('close')) {
    return "We're open Monday-Friday from 9:00 AM to 6:00 PM, and Saturday from 10:00 AM to 4:00 PM. We're closed on Sundays. Is there anything specific you'd like to know?";
  }
  
  // Contact information
  if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email') || lowerMessage.includes('call')) {
    return "You can reach us at:\n📞 Phone: (555) 123-4567\n📧 Email: info@yourbusiness.com\n\nWe typically respond to emails within 24 hours. Would you like to know anything else?";
  }
  
  // Location/Address
  if (lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('where')) {
    return "We're located at:\n📍 123 Main Street\nYour City, ST 12345\n\nWe have free parking available. Need directions?";
  }
  
  // Services
  if (lowerMessage.includes('service') || lowerMessage.includes('offer') || lowerMessage.includes('do you')) {
    return "We offer a comprehensive range of services including:\n\n✓ Professional Consultation\n✓ Custom Solutions\n✓ Ongoing Support\n✓ Training & Education\n\nWhich service are you interested in learning more about?";
  }
  
  // Pricing
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much') || lowerMessage.includes('fee')) {
    return "Our pricing is customized based on your specific needs and requirements. We offer competitive rates and flexible payment options. Would you like to schedule a free consultation to discuss pricing for your project?";
  }
  
  // Appointment/Booking
  if (lowerMessage.includes('appointment') || lowerMessage.includes('book') || lowerMessage.includes('schedule') || lowerMessage.includes('meeting')) {
    return "I'd be happy to help you schedule an appointment! You can:\n\n1. Call us at (555) 123-4567\n2. Email us at info@yourbusiness.com\n3. Use our online booking system\n\nWhat works best for you?";
  }
  
  // Thank you
  if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
    return "You're very welcome! Is there anything else I can help you with today?";
  }
  
  // Goodbye
  if (lowerMessage.match(/^(bye|goodbye|see you|talk later)/)) {
    return "Thank you for chatting with us! Have a great day, and feel free to reach out anytime. Goodbye! 👋";
  }
  
  // Help/Support
  if (lowerMessage.includes('help') || lowerMessage.includes('support') || lowerMessage.includes('assist')) {
    return "I'm here to help! You can ask me about:\n\n• Business hours\n• Our services\n• Contact information\n• Location and directions\n• Pricing and quotes\n• Scheduling appointments\n\nWhat would you like to know?";
  }
  
  // Default response with context awareness
  if (history.length > 2) {
    return "I understand you're asking about that. Could you provide a bit more detail so I can give you the most accurate information? Or feel free to ask about our hours, services, location, or pricing.";
  }
  
  return "Thanks for your message! I'm here to help with information about our business. You can ask me about our hours, services, location, pricing, or how to contact us. What would you like to know?";
}

// Start server
app.listen(PORT, () => {
  console.log(`✅ Chatbot API server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
  console.log(`💬 Chat endpoint: http://localhost:${PORT}/api/chat`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  app.close(() => {
    console.log('HTTP server closed');
  });
});
