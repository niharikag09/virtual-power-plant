import React from 'react';

const TestDashboard: React.FC = () => {
  return (
    <div>
      <h1 style={{ color: 'white', fontSize: '48px', margin: '20px' }}>
        TESLA VPP WORKING! ⚡
      </h1>
      <div style={{ 
        background: 'blue', 
        color: 'white', 
        padding: '40px',
        margin: '20px',
        fontSize: '24px'
      }}>
        This is the dashboard content!
      </div>
    </div>
  );
};

export default TestDashboard;
