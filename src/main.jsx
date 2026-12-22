import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary label="App Root Shield">
      <App />
import './styles/arena.css';
    </ErrorBoundary>
  </React.StrictMode>
);
