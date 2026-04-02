import React from 'react';
import ReactDOM from 'react-dom/client';
import ChatbotWidget from './ChatbotWidget';
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ChatbotWidget />
  </React.StrictMode>
);
