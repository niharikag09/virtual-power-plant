import React, { useState, useEffect } from 'react';
import { Text } from '@fluentui/react-components';

interface SimpleEnergyFlowProps {
  className?: string;
}

const SimpleEnergyFlow: React.FC<SimpleEnergyFlowProps> = ({ className }) => {
  const [energyFlow, setEnergyFlow] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setEnergyFlow(prev => (prev + 1) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={className} style={{
      background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
      borderRadius: '12px',
      padding: '24px',
      color: 'white',
      minHeight: '400px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>⚡</div>
        <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>
          Energy Flow
        </Text>
      </div>

      {/* Simple Energy Flow Visualization */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '200px',
        position: 'relative'
      }}>
        {/* Grid */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          padding: '16px',
          textAlign: 'center',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>🏭</div>
          <Text size={300} style={{ color: 'white' }}>Grid</Text>
        </div>

        {/* Animated Flow Line */}
        <div style={{
          flex: 1,
          height: '4px',
          background: 'rgba(255, 255, 255, 0.2)',
          margin: '0 16px',
          borderRadius: '2px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: `${energyFlow}%`,
            width: '20px',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, #00ff88, transparent)',
            borderRadius: '2px',
            transition: 'left 0.1s ease'
          }} />
        </div>

        {/* Datacenter */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          padding: '16px',
          textAlign: 'center',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>🏢</div>
          <Text size={300} style={{ color: 'white' }}>Datacenter</Text>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        marginTop: '24px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <Text size={400} style={{ color: '#00ff88', fontWeight: 'bold', display: 'block' }}>
            247 MW
          </Text>
          <Text size={200} style={{ color: 'white', opacity: 0.8 }}>
            Consumption
          </Text>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Text size={400} style={{ color: '#00ff88', fontWeight: 'bold', display: 'block' }}>
            180 MWh
          </Text>
          <Text size={200} style={{ color: 'white', opacity: 0.8 }}>
            Storage
          </Text>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Text size={400} style={{ color: '#00ff88', fontWeight: 'bold', display: 'block' }}>
            89 MW
          </Text>
          <Text size={200} style={{ color: 'white', opacity: 0.8 }}>
            Renewable
          </Text>
        </div>
      </div>
    </div>
  );
};

export default SimpleEnergyFlow;
