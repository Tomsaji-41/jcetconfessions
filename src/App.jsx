import React, { useState } from 'react';
import Splash from './components/Splash';
import Home from './components/Home';
import Library from './components/Library';

export default function App() {
  const [page, setPage] = useState('splash');

  return (
    <>
      {page === 'splash' && <Splash onDone={() => setPage('home')} />}
      {page === 'home' && (
        <div className="app-container">
          <Home onNavigate={setPage} />
        </div>
      )}
      {page === 'library' && (
        <div className="app-container">
          <Library onNavigate={setPage} />
        </div>
      )}
    </>
  );
}
