import React from 'react';

interface CharacterProps {
  name?: string;
  color?: string;
  emoji?: string;
}

const Character: React.FC<CharacterProps> = ({ name = '🙂', color = '#ffd54f', emoji = '🙂' }) => (
  <div style={{
    width: 32,
    height: 32,
    background: color,
    border: '2px solid #333',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '18px',
    position: 'relative',
    boxShadow: '0 2px 6px #333',
  }}>
    <span role="img" aria-label="character">{emoji}</span>
    <div style={{
      position: 'absolute',
      bottom: -18,
      left: 0,
      width: '100%',
      textAlign: 'center',
      fontSize: '12px',
      color: '#222',
      fontWeight: 'normal',
    }}>{name}</div>
  </div>
);

export default Character;
