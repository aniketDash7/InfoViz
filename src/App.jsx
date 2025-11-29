import React, { useState, useEffect, useCallback } from 'react';
import MapViz from './components/MapViz';
import Controls from './components/Controls';
import { generateData } from './utils/dataGenerator';

const INITIAL_VIEW_STATE = {
  longitude: -95,
  latitude: 37,
  zoom: 3.5,
  pitch: 45,
  bearing: 0
};

const MAX_TIME = 100;

function App() {
  const [data, setData] = useState({ users: [], interactions: [] });
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);

  // Load Data
  useEffect(() => {
    const newData = generateData(3000, MAX_TIME);
    setData(newData);
  }, []);

  // Animation Loop
  useEffect(() => {
    let animationFrame;

    if (isPlaying) {
      const animate = () => {
        setTime(prev => {
          if (prev >= MAX_TIME) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 0.1; // Speed of animation
        });
        animationFrame = requestAnimationFrame(animate);
      };
      animationFrame = requestAnimationFrame(animate);
    }

    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying]);

  const handleReset = useCallback(() => {
    setTime(0);
    setIsPlaying(false);
    // Regenerate data for variety
    const newData = generateData(3000, MAX_TIME);
    setData(newData);
  }, []);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <MapViz
        data={data}
        time={time}
        viewState={viewState}
        onViewStateChange={({ viewState }) => setViewState(viewState)}
      />

      <Controls
        time={Math.floor(time)}
        maxTime={MAX_TIME}
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onTimeChange={setTime}
        onReset={handleReset}
      />

      {/* Title Overlay */}
      <div className="absolute top-8 left-8 z-10 pointer-events-none">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-blue-500 filter drop-shadow-lg">
          VIRAL SPREAD
        </h1>
        <p className="text-gray-400 text-sm mt-2 max-w-xs">
          Visualizing the propagation of misinformation vs. verified news across the network.
        </p>
      </div>
    </div>
  );
}

export default App;
