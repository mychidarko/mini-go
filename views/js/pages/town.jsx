import { useRef, useEffect, useState } from 'react';
import { Head } from '@inertiajs/react';
import Character from './character';

// Default values if not provided
const DEFAULT_WIDTH = 800;
const DEFAULT_HEIGHT = 600;
const CHARACTER_SIZE = 32;
const NUM_CHARACTERS = 5;

function getRandomPosition() {
  return {
    x: Math.random() * (TOWN_WIDTH - HUMAN_SIZE),
    y: Math.random() * (TOWN_HEIGHT - HUMAN_SIZE),
  };
}

const Town = ({ width = DEFAULT_WIDTH, height = DEFAULT_HEIGHT }) => {
  const canvasRef = useRef(null);
  // Create random characters
  const [characters, setCharacters] = useState(
    Array.from({ length: NUM_CHARACTERS }, () =>
      Character.random(width, height, CHARACTER_SIZE)
    )
  );
  // Assign current user to first character on init
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, width, height);
    // Draw town background
    ctx.fillStyle = '#e0e0e0';
    ctx.fillRect(0, 0, width, height);
    // Draw characters
    characters.forEach((char, idx) => {
      ctx.fillStyle = idx === selected ? char.color : '#333';
      ctx.fillRect(char.x, char.y, CHARACTER_SIZE, CHARACTER_SIZE);
      ctx.fillStyle = '#fff';
      ctx.font = '16px Arial';
      ctx.fillText(char.emoji, char.x + 4, char.y + 24);
      ctx.fillStyle = '#222';
      ctx.font = '12px Arial';
      ctx.fillText(char.name, char.x, char.y + CHARACTER_SIZE + 12);
    });
  }, [characters, selected, width, height]);

  // Move selected human with arrow keys
  useEffect(() => {
    function handleKey(e) {
      if (selected === null) return;
      setCharacters((prev) => {
        return prev.map((char, idx) => {
          if (idx !== selected) return char;
          let { x, y } = char;
          if (e.key === 'ArrowUp') y = Math.max(0, y - 10);
          if (e.key === 'ArrowDown')
            y = Math.min(height - CHARACTER_SIZE, y + 10);
          if (e.key === 'ArrowLeft') x = Math.max(0, x - 10);
          if (e.key === 'ArrowRight')
            x = Math.min(width - CHARACTER_SIZE, x + 10);
          return new Character({ ...char, x, y });
        });
      });
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selected, width, height]);

  // Select human on click
  function handleCanvasClick(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const idx = characters.findIndex(
      (char) =>
        x >= char.x &&
        x <= char.x + CHARACTER_SIZE &&
        y >= char.y &&
        y <= char.y + CHARACTER_SIZE
    );
    setSelected(idx !== -1 ? idx : null);
  }

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        border: '2px solid #333',
        background: '#e0e0e0',
        cursor: 'pointer',
      }}
      onClick={handleCanvasClick}
    />
  );
};

export default Town;
