import React from 'react';

const TestApp: React.FC = () => {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '24px',
      fontFamily: 'Segoe UI, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1>🚀 Test App Working!</h1>
        <p>If you see this, React is rendering correctly</p>
      </div>
    </div>
  );
};

export default TestApp;
