import React from 'react';
import { Text, Card } from '@fluentui/react-components';
import SimpleEnergyFlow from './SimpleEnergyFlow';

const MinimalDashboard: React.FC = () => {
  return (
    <div style={{ 
      padding: '20px', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      {/* Tesla Header */}
      <div style={{
        textAlign: 'center',
        padding: '20px',
        background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
        borderRadius: '12px',
        color: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <div style={{ fontSize: '48px' }}>⚡</div>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: '300', margin: '0 0 8px 0' }}>
              Microsoft Virtual Power Plant
            </h1>
            <p style={{ fontSize: '16px', opacity: 0.9, margin: 0 }}>
              Tesla-Inspired Energy Management System
            </p>
          </div>
        </div>
        <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center', gap: '24px', fontSize: '14px' }}>
          <span>🔋 180.2 MWh Storage</span>
          <span>⚡ 247.5 MW Consumption</span>
          <span>🌱 89.3 MW Renewable</span>
          <span>🏢 5/6 Datacenters Online</span>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '24px',
        minHeight: '500px'
      }}>
        {/* Energy Flow */}
        <SimpleEnergyFlow />
        
        {/* Power Metrics */}
        <div style={{
          background: 'linear-gradient(135deg, #107c10 0%, #0b5a0b 100%)',
          borderRadius: '12px',
          padding: '24px',
          color: 'white'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>�</div>
            <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>
              Power Metrics
            </Text>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              padding: '16px',
              backdropFilter: 'blur(10px)'
            }}>
              <Text size={300} style={{ color: 'white', opacity: 0.8, display: 'block' }}>
                Grid Efficiency
              </Text>
              <Text size={600} style={{ color: '#00ff88', fontWeight: 'bold' }}>
                94.2%
              </Text>
            </div>
            
            <div style={{
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              padding: '16px',
              backdropFilter: 'blur(10px)'
            }}>
              <Text size={300} style={{ color: 'white', opacity: 0.8, display: 'block' }}>
                Carbon Intensity
              </Text>
              <Text size={600} style={{ color: '#00ff88', fontWeight: 'bold' }}>
                0.42 kg/kWh
              </Text>
            </div>
            
            <div style={{
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              padding: '16px',
              backdropFilter: 'blur(10px)'
            }}>
              <Text size={300} style={{ color: 'white', opacity: 0.8, display: 'block' }}>
                Peak Demand
              </Text>
              <Text size={600} style={{ color: '#00ff88', fontWeight: 'bold' }}>
                312 MW
              </Text>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Charts */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px'
      }}>
        <Card style={{
          background: 'linear-gradient(135deg, #8764b8 0%, #5a3f7c 100%)',
          border: 'none',
          color: 'white',
          padding: '24px'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>📈</div>
            <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>
              Consumption Trends
            </Text>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Text style={{ color: 'white', opacity: 0.8 }}>
              Real-time power consumption monitoring across all Microsoft datacenters
            </Text>
          </div>
        </Card>

        <Card style={{
          background: 'linear-gradient(135deg, #ff8c00 0%, #cc7000 100%)',
          border: 'none',
          color: 'white',
          padding: '24px'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🌱</div>
            <Text size={400} style={{ color: 'white', fontWeight: 'bold' }}>
              Renewable Generation
            </Text>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Text style={{ color: 'white', opacity: 0.8 }}>
              Solar and wind energy integration with datacenter operations
            </Text>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MinimalDashboard;
