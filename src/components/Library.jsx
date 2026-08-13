import React, { useState, useEffect } from 'react';

export default function Library({ onNavigate }) {
  const [list, setList] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('jcetConfessions') || '[]');
    // Reverse array to display newest first
    setList([...saved].reverse());
  }, []);

  return (
    <div id="library">
      <div className="header">
        <button className="nav-btn" onClick={() => onNavigate('home')}>
          🏠 Home
        </button>
        <span className="brand-title">The Library</span>
      </div>

      <div className="glass-card">
        <span className="section-label">Recent Submissions</span>
        {list.length === 0 ? (
          <div className="empty-state" style={{ textAlign: 'center' }}>
            No confessions yet.
          </div>
        ) : (
          <div className="confession-list">
            {list.map((c) => {
              // Extract emoji safely (mood can be object from previous version or string like "Happy 😊")
              const emoji = typeof c.mood === 'string'
                ? (c.mood.split(' ')[1] || '🤔')
                : (c.mood?.emoji || '🤔');

              return (
                <div key={c.id} className="confession-card">
                  <div className="card-header">
                    <span className="card-mood-badge">
                      {emoji}
                    </span>
                    <span className="card-date">{c.date}</span>
                  </div>
                  <div className="card-text">{c.text}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
