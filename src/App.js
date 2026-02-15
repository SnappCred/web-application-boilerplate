import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Web Application Boilerplate</h1>
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
      </header>
      <Analytics />
    </div>
  );
}

export default App;
