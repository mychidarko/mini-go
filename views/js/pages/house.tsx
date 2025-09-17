const House: React.FC = () => (
  <div style={{
    width: 32,
    height: 32,
    background: '#b5651d',
    border: '2px solid #333',
    borderRadius: '4px',
    position: 'relative',
    boxShadow: '0 2px 6px #333',
  }}>
    <div style={{
      width: '100%',
      height: '10px',
      background: '#6b4f1d',
      position: 'absolute',
      top: '-10px',
      left: 0,
      borderRadius: '4px 4px 0 0',
      borderBottom: '2px solid #333',
    }} />
    <div style={{
      width: '8px',
      height: '12px',
      background: '#333',
      position: 'absolute',
      bottom: '4px',
      left: '12px',
      borderRadius: '2px',
    }} />
  </div>
);

export default House;
