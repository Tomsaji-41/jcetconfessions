import React, { useState } from 'react';

// ==========================================================================
// CONFIGURATION & DATA (EDIT ME points for customize themes, moods, and quotes)
// ==========================================================================

// EDIT ME: Available moods list with label and emoji
const moodList = [
  'Happy 😊',
  'Sad 😢',
  'Angry 😡',
  'Romantic 😍',
  'Random 🤔'
];

// EDIT ME: Wholesome/fun quote list keyed by lowercase mood name (5 quotes per mood)
const loveThoughts = {
  happy: [
    "Your smile could easily light up the entire JCET library!",
    "Happiness looks gorgeous on you, keep spreading those positive vibes around campus.",
    "Someone's day instantly gets 10x better just by bumping into you in the hallway.",
    "Keep shining! The campus is significantly warmer with you here.",
    "May your week be as bright and cheerful as a fresh morning coffee!"
  ],
  sad: [
    "It's completely okay to have off days. Be gentle with yourself today.",
    "Tough times don't last, but tough people do. You've got this!",
    "Take a deep breath. Better, sunnier days are right around the corner.",
    "Sending you a giant digital hug. Tomorrow is a brand new start.",
    "Even on cloudy days, you are still a bright light to the people around you."
  ],
  angry: [
    "Take a deep breath in... and let it all go. You are way bigger than this annoyance.",
    "Scream it out or write it down—then dust it off and keep your head held high.",
    "Don't let temporary situations steal your peace of mind. Shake it off!",
    "Go grab a sweet treat. You deserve a pause and a smile right now.",
    "This too shall pass. Keep your cool; you're doing great."
  ],
  romantic: [
    "Someone on campus has a secret crush on you—yes, you!",
    "Love is in the air, and it's probably lingering right around your seat.",
    "Every sweet confession starts with a spark. Hope yours finds its way!",
    "May your life be filled with the kind of love that makes you write happy poetry.",
    "Follow your heart, it knows the way to the best adventures."
  ],
  random: [
    "Life is a mystery, and so is whoever is reading this confession right now!",
    "Here is your daily reminder that you are awesome just the way you are.",
    "Who knows what tomorrow brings? Embrace the beautiful chaos of college life.",
    "A random act of kindness will make someone's whole week. Why not start today?",
    "Stay curious, stay humble, and keep asking questions!"
  ]
};

export default function Home({ onNavigate }) {
  const [selectedMood, setSelectedMood] = useState('');
  const [text, setText] = useState('');
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalQuote, setModalQuote] = useState('');
  const [modalEmoji, setModalEmoji] = useState('🤔');

  const handleSubmit = () => {
    const textContent = text.trim();
    if (!textContent) {
      alert('Please write something before submitting your confession!');
      return;
    }

    // EDIT ME: Default to "Random 🤔" if selectedMood is empty
    const moodToSave = selectedMood || 'Random 🤔';

    const newConfession = {
      id: Date.now(),
      mood: moodToSave,
      text: textContent,
      date: new Date().toLocaleString()
    };

    // Save to localStorage
    const savedConfessions = JSON.parse(localStorage.getItem('jcetConfessions') || '[]');
    savedConfessions.push(newConfession);
    localStorage.setItem('jcetConfessions', JSON.stringify(savedConfessions));

    // Get emoji and key from the mood string (e.g., "Happy 😊" -> "happy", "😊")
    const parts = moodToSave.split(' ');
    const label = parts[0] || 'Random';
    const emoji = parts[1] || '🤔';
    const moodKey = label.toLowerCase();

    // Pick random quote
    const quotes = loveThoughts[moodKey] || loveThoughts['random'];
    const randomIndex = Math.floor(Math.random() * quotes.length);

    setModalQuote(quotes[randomIndex]);
    setModalEmoji(emoji);
    setShowModal(true);

    // Clear inputs after submission
    setText('');
    setSelectedMood('');
  };

  return (
    <div id="home">
      <div className="header">
        <span className="brand-title">JCET Confessions</span>
        <button className="nav-btn" onClick={() => onNavigate('library')}>
          Library ➜
        </button>
      </div>

      <div className="glass-card">
        <span className="section-label">Select Your Mood</span>
        <div className="mood-grid">
          {moodList.map((mood) => {
            const parts = mood.split(' ');
            const label = parts[0];
            const emoji = parts[1];
            return (
              <button
                key={mood}
                className={`mood-btn ${selectedMood === mood ? 'active' : ''}`}
                onClick={() => setSelectedMood(mood)}
              >
                <span className="emoji">{emoji}</span>
                <span className="label">{label}</span>
              </button>
            );
          })}
        </div>

        <span className="section-label">Write your secret confession...</span>
        <textarea
          className="confess-textarea"
          placeholder="No one knows who you are. Spill the beans..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button className="btn-submit" onClick={handleSubmit}>
          Submit Confession
        </button>
      </div>

      {/* Modal Popup */}
      <div className={`modal-overlay ${showModal ? 'active' : ''}`}>
        <div className="modal-card">
          <div className="modal-emoji">{modalEmoji}</div>
          <div className="modal-title">Sent anonymously!</div>
          <div className="modal-quote">"{modalQuote}"</div>
          <button className="btn-close" onClick={() => setShowModal(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
