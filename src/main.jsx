import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Mount the React application into the root element.  The strict mode
// highlights potential problems in development and is safe to remove in
// production if desired.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);