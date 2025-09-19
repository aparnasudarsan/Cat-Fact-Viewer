import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import FactViewer from './pages/FactViewer';
import LandingPage from './pages/Landing';

import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Cat Fact Viewer</h1>
        <nav>
          <Link to="/">Fact Viewer</Link>
          <Link to="/LandingPage">About</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<FactViewer />} />
          <Route path="/LandingPage" element={<LandingPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
