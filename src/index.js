import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Mount the React application into the root element from the HTML page.
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
