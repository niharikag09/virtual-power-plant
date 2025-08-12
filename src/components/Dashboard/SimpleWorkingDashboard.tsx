import React from 'react';
import { Text } from '@fluentui/react-components';

const WorkingDashboard: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <div style={{
        background: 'white',
        borderRadius: '8px',
        padding: '24px',
        marginBottom: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <Text as="h1" size={600} style={{ marginBottom: '16px' }}>
          Virtual Power Plant Dashboard
        </Text>
        <Text style={{ color: '#666' }}>
          Welcome to the Microsoft Datacenter Energy Management System
        </Text>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px'
      }}>
        
        <div style={{
          background: '#e74856',
          borderRadius: '8px',
          padding: '20px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>⚡</div>
          <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>Energy Flow</Text>
          <div style={{ marginTop: '12px' }}>
            <Text style={{ color: 'white', fontSize: '18px' }}>247 MW</Text>
            <br />
            <Text style={{ color: 'white', opacity: 0.8, fontSize: '12px' }}>Current Usage</Text>
          </div>
        </div>

        <div style={{
          background: '#107c10',
          borderRadius: '8px',
          padding: '20px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🔋</div>
          <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>Battery Storage</Text>
          <div style={{ marginTop: '12px' }}>
            <Text style={{ color: 'white', fontSize: '18px' }}>180 MWh</Text>
            <br />
            <Text style={{ color: 'white', opacity: 0.8, fontSize: '12px' }}>Available</Text>
          </div>
        </div>

        <div style={{
          background: '#0078d4',
          borderRadius: '8px',
          padding: '20px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🌊</div>
          <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>Renewable Energy</Text>
          <div style={{ marginTop: '12px' }}>
            <Text style={{ color: 'white', fontSize: '18px' }}>125 MW</Text>
            <br />
            <Text style={{ color: 'white', opacity: 0.8, fontSize: '12px' }}>Hydroelectric</Text>
          </div>
        </div>

        <div style={{
          background: '#8b5cf6',
          borderRadius: '8px',
          padding: '20px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏢</div>
          <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>Datacenters</Text>
          <div style={{ marginTop: '12px' }}>
            <Text style={{ color: 'white', fontSize: '18px' }}>5/6</Text>
            <br />
            <Text style={{ color: 'white', opacity: 0.8, fontSize: '12px' }}>Online</Text>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default WorkingDashboard;
