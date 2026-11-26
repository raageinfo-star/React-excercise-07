
import React, { useState, useEffect } from 'react';

function MouseTracker() {

  // Store mouse coordinates
  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });

  useEffect(() => {

    // Function to track mouse movement
    const handleMouseMove = (event) => {
      setPosition({
        x: event.clientX,
        y: event.clientY
      });
    };

    // Add event listener
    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup event listener
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };

  }, []);

  return (
    <div>
      <h2>Mouse Position Tracker</h2>

      <p>X Position: {position.x}</p>
      <p>Y Position: {position.y}</p>
    </div>
  );
}

export default MouseTracker;
