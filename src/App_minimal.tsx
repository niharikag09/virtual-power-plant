import React from 'react';
import { Text } from '@fluentui/react-components';

const App: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <Text as="h1">Virtual Power Plant</Text>
      <Text>Dashboard is working!</Text>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
        marginTop: '20px'
      }}>
        <div style={{ background: '#e74856', padding: '20px', color: 'white', borderRadius: '8px' }}>
          <Text style={{ color: 'white' }}>Energy: 247 MW</Text>
        </div>
        <div style={{ background: '#107c10', padding: '20px', color: 'white', borderRadius: '8px' }}>
          <Text style={{ color: 'white' }}>Storage: 180 MWh</Text>
        </div>
      </div>
    </div>
  );
};

export default App;
