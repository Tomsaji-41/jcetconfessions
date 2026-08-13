import React, { useEffect } from 'react';

export default function Splash({ onDone }) {
  useEffect(() => {
    // EDIT ME: Splash Screen display duration in milliseconds (3000 = 3 seconds)
    const SPLASH_DURATION = 3000;

    const timer = setTimeout(() => {
      onDone();
    }, SPLASH_DURATION);

    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div id="splash">
      <div className="splash-content">
        {/* EDIT ME: Splash Title */}
        <div className="splash-logo">JCET Confessions</div>
        {/* EDIT ME: Splash Subtitle */}
        <div className="splash-subtitle">Whispers from the campus corridors...</div>
      </div>
    </div>
  );
}
