import React, { useState, useEffect } from 'react';
import { Text } from '@fluentui/react-components';
import EnergyFlowDiagram from './EnergyFlowDiagram_Tesla';
import PowerMetrics from './PowerMetrics';
import RealTimeChart from './RealTimeChart_Tesla';

const EnhancedDashboard: React.FC = () => {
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
    <div style={{ 
      padding: '24px', 
      height: '100vh', 
      overflowY: 'auto',
      overflowX: 'hidden'
    }}>
      {/* Enhanced Header */}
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
          <Text as="h1" size={600} style={{ color: 'white', fontWeight: 'bold', marginBottom: '16px' }}>
            Virtual Power Plant - Advanced Mode
          </Text>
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Advanced Energy Flow Diagram */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.95) 100%)',
          borderRadius: '16px',
          padding: '24px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <Text as="h2" size={500} style={{ marginBottom: '16px', fontWeight: 'bold' }}>
            Advanced Energy Flow Visualization
          </Text>
          <div style={{ height: '400px' }}>
            <EnergyFlowDiagram />
          </div>
        </div>

        {/* Power Metrics and Chart in a row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.95) 100%)',
            borderRadius: '16px',
            padding: '24px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}>
            <Text as="h2" size={500} style={{ marginBottom: '16px', fontWeight: 'bold' }}>
              Advanced Power Metrics
            </Text>
            <PowerMetrics />
          </div>

          <div style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.95) 100%)',
            borderRadius: '16px',
            padding: '24px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}>
            <Text as="h2" size={500} style={{ marginBottom: '16px', fontWeight: 'bold' }}>
              Real-Time Analytics
            </Text>
            <RealTimeChart type="consumption" height={300} title="Energy Consumption" showControls={true} />
          </div>
        </div>

        {/* Additional Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.95) 100%)',
            borderRadius: '16px',
            padding: '24px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}>
            <Text as="h2" size={500} style={{ marginBottom: '16px', fontWeight: 'bold' }}>
              Energy Storage Trends
            </Text>
            <RealTimeChart type="generation" height={300} title="Energy Generation" showControls={true} />
          </div>

          <div style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.95) 100%)',
            borderRadius: '16px',
            padding: '24px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}>
            <Text as="h2" size={500} style={{ marginBottom: '16px', fontWeight: 'bold' }}>
              Grid Efficiency
            </Text>
            <RealTimeChart type="efficiency" height={300} title="System Efficiency" showControls={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;
