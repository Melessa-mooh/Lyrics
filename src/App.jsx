import React, { useState, useEffect, useCallback } from 'react';

// Define the configuration for each singer, including their unique ID, display name, and Tailwind color classes.
const SINGER_CONFIG = [
  { id: 'first', name: 'FIRST SINGER', color: 'bg-fuchsia-500', hover: 'hover:bg-fuchsia-600' },
  { id: 'second', name: 'SECOND SINGER', color: 'bg-lime-500', hover: 'hover:bg-lime-600' },
  { id: 'third', name: 'THIRD SINGER', color: 'bg-teal-500', hover: 'hover:bg-teal-600' },
  { id: 'fourth', name: 'FOURTH SINGER', color: 'bg-pink-500', hover: 'hover:bg-pink-600' },
];

/**
 * Main application component for the Song Lyric Composer.
 */
const App = () => {
  // State for the list of lyrics (the completed song)
  const [lyrics, setLyrics] = useState([]);
  // State for the text currently being typed in the input field
  const [currentLyric, setCurrentLyric] = useState('');
  // State to track which singer is currently selected to add the next line
  const [activeSingerId, setActiveSingerId] = useState(SINGER_CONFIG[0].id);
  // State to store the configuration object of the active singer for easy access
  const [activeSinger, setActiveSinger] = useState(SINGER_CONFIG[0]);

  // Update the active singer object whenever the ID changes
  useEffect(() => {
    const singer = SINGER_CONFIG.find(s => s.id === activeSingerId);
    setActiveSinger(singer || SINGER_CONFIG[0]);
  }, [activeSingerId]);

  /**
   * Adds the current lyric line to the song and resets the input.
   */
  const addLyric = useCallback(() => {
    const trimmedLyric = currentLyric.trim();
    if (trimmedLyric) {
      const newLine = {
        text: trimmedLyric,
        singerId: activeSinger.id,
        singerName: activeSinger.name,
        color: activeSinger.color,
        timestamp: Date.now(),
      };
      setLyrics(prev => [...prev, newLine]);
      setCurrentLyric(''); // Clear the input field
    }
  }, [currentLyric, activeSinger]);

  /**
   * Handles key presses in the input field (specifically 'Enter' to submit).
   */
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      addLyric();
    }
  };

  /**
   * Handle singer change and clear input field
   */
  const handleSingerChange = useCallback((singerId) => {
    setActiveSingerId(singerId);
    setCurrentLyric(''); // Clear input when switching singers
  }, []);

  /**
   * A component to render the selection button for a single singer.
   */
  const SingerButton = ({ config, isActive, onClick }) => {
    const baseClasses = 'w-full py-3 px-2 text-sm font-bold tracking-wider transition-all duration-200 cursor-pointer rounded-t-lg';
    const activeClasses = `${config.color} text-white shadow-lg z-10 scale-[1.02]`;
    const inactiveClasses = 'text-gray-700 bg-gray-200 border-b-4 border-gray-300 hover:bg-gray-300';
    
    return (
      <div 
        className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
        onClick={() => onClick(config.id)}
      >
        {config.name}
      </div>
    );
  };

  /**
   * A component to render a single line of the song lyrics.
   */
  const LyricLine = ({ line }) => {
    return (
      <div 
        className={`p-3 my-2 rounded-lg shadow-md transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center text-white font-medium ${line.color}`}
      >
        <span className="text-sm tracking-wide break-words pr-4 w-full sm:w-auto order-2 sm:order-1">{line.text}</span>
        <span className="text-xs font-semibold opacity-80 mb-1 sm:mb-0 order-1 sm:order-2">({line.singerName})</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center font-sans">
      
      <header className="py-6 flex flex-col items-center gap-3">
        <img src="/music-logo.svg" alt="Music Logo" className="w-16 h-16" />
        <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">
          Complete the Lyrics
        </h1>
      </header>

      {/* Main Composition Card */}
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-xl p-4 md:p-8">
        
        {/* Singer Selection Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          {SINGER_CONFIG.map((config) => (
            <SingerButton
              key={config.id}
              config={config}
              isActive={activeSingerId === config.id}
              onClick={handleSingerChange}
            />
          ))}
        </div>

        {/* Input Area */}
        <div className="flex flex-col gap-3 mb-8">
          <input
            type="text"
            className="flex-grow p-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-50 w-full"
            style={{ 
              borderColor: activeSinger.color.replace('bg-', 'border-'), // Dynamic border color
              boxShadow: `0 0 10px -5px ${activeSinger.color.replace('bg-', 'var(--tw-color-')}` // Slight dynamic shadow
            }}
            placeholder={`Enter lyric line for ${activeSinger.name}...`}
            value={currentLyric}
            onChange={(e) => setCurrentLyric(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label={`Lyric input for ${activeSinger.name}`}
          />
        </div>

        {/* Song Display Area */}
        <h2 className="text-xl font-bold text-gray-700 mb-4 border-b pb-2">
          The Song ({lyrics.length} Lines)
        </h2>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 min-h-[200px] max-h-[500px] overflow-y-auto shadow-inner">
          {lyrics.length === 0 ? (
            <p className="text-gray-500 text-center py-10 italic">
              Start adding the first lines of your new song!
            </p>
          ) : (
            lyrics.map((line, index) => (
              <LyricLine key={line.timestamp + index} line={line} />
            ))
          )}
        </div>
        
      </div>

    </div>
  );
};

export default App;
