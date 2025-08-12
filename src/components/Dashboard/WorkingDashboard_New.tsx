import React, { useState, useEffect } from 'react';
import { Text, Button } from '@fluentui/react-components';

const WorkingDashboard: React.FC = () => {
  const [energyData, setEnergyData] = useState({
    consumption: 247,
    storage: 180,
    renewable: 89,
    renewables: 125,
    efficiency: 94.2,
    gridFlow: 158,
    datacentersOnline: 5
  });

  const [particleAnimation, setParticleAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setEnergyData(prev => ({
        ...prev,
        consumption: 220 + Math.sin(Date.now() / 10000) * 30,
        storage: 150 + Math.cos(Date.now() / 8000) * 50,
        renewable: 80 + Math.sin(Date.now() / 12000) * 20,
        renewables: 100 + Math.cos(Date.now() / 15000) * 25,
        efficiency: 92 + Math.sin(Date.now() / 20000) * 5,
        gridFlow: 140 + Math.cos(Date.now() / 18000) * 30
      }));
      setParticleAnimation(prev => (prev + 1) % 100);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '24px' }}>
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at ${50 + Math.sin(particleAnimation / 10) * 20}% ${50 + Math.cos(particleAnimation / 8) * 15}%, rgba(0, 255, 136, 0.1) 0%, transparent 50%)`,
          animation: 'pulse 4s ease-in-out infinite'
        }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <Text as="h1" size={600} style={{ color: 'white', fontWeight: 'bold', margin: 0 }}>
              Virtual Power Plant
            </Text>
            <Button
              appearance="outline"
              style={{
                borderColor: '#00ff88',
                color: '#00ff88',
                background: 'rgba(0,255,136,0.1)',
                fontSize: '14px',
                padding: '8px 16px'
              }}
              onClick={() => {
                // Reload the app to show the splash screen with mode choice
                window.location.reload();
              }}
            >
              🔥 Switch to Advanced Mode
            </Button>
          </div>
          <Text style={{ color: 'white', opacity: 0.8, fontSize: '18px' }}>
            Real-time Energy Management & Grid Integration
          </Text>
        </div>
        
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.7; }
          }
        `}</style>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px'
      }}>
        
        <div style={{
          background: 'linear-gradient(135deg, #e74856 0%, #c4384d 100%)',
          borderRadius: '12px',
          padding: '24px',
          color: 'white',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => { if (e.currentTarget) e.currentTarget.style.transform = 'scale(1.02)'; }}
        onMouseLeave={(e) => { if (e.currentTarget) e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>⚡</div>
            <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>Energy Flow</Text>
            <div style={{ marginTop: '16px' }}>
              <Text style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
                {energyData.consumption.toFixed(1)} MW
              </Text>
              <br />
              <Text style={{ color: 'white', opacity: 0.8, fontSize: '12px' }}>
                Current Consumption
              </Text>
            </div>
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #107c10 0%, #0b5a0b 100%)',
          borderRadius: '12px',
          padding: '24px',
          color: 'white',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => { if (e.currentTarget) e.currentTarget.style.transform = 'scale(1.02)'; }}
        onMouseLeave={(e) => { if (e.currentTarget) e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🔋</div>
            <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>Battery Storage</Text>
            <div style={{ marginTop: '16px' }}>
              <Text style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
                {energyData.storage.toFixed(1)} MWh
              </Text>
              <br />
              <Text style={{ color: 'white', opacity: 0.8, fontSize: '12px' }}>
                {((energyData.storage / 200) * 100).toFixed(1)}% Capacity
              </Text>
            </div>
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #0078d4 0%, #005a9e 100%)',
          borderRadius: '12px',
          padding: '24px',
          color: 'white',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => { if (e.currentTarget) e.currentTarget.style.transform = 'scale(1.02)'; }}
        onMouseLeave={(e) => { if (e.currentTarget) e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🌊</div>
            <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>Renewable Energy</Text>
            <div style={{ marginTop: '16px' }}>
              <Text style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
                {energyData.renewables.toFixed(1)} MW
              </Text>
              <br />
              <Text style={{ color: 'white', opacity: 0.8, fontSize: '12px' }}>
                Hydroelectric
              </Text>
            </div>
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
          borderRadius: '12px',
          padding: '24px',
          color: 'white',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => { if (e.currentTarget) e.currentTarget.style.transform = 'scale(1.02)'; }}
        onMouseLeave={(e) => { if (e.currentTarget) e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏢</div>
            <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>Datacenters</Text>
            <div style={{ marginTop: '16px' }}>
              <Text style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
                {energyData.datacentersOnline}/6
              </Text>
              <br />
              <Text style={{ color: 'white', opacity: 0.8, fontSize: '12px' }}>Online</Text>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default WorkingDashboard;
