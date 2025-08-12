import React from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Card,
} from '@fluentui/react-components';

const useStyles = makeStyles({
  dashboard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    height: '100%',
    padding: '20px',
    background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
    minHeight: '100vh',
  },
  testCard: {
    padding: '24px',
    textAlign: 'center',
    background: 'white',
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: tokens.shadow8,
  },
  teslaHeader: {
    textAlign: 'center',
    marginBottom: '32px',
    padding: '20px',
    background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
    borderRadius: tokens.borderRadiusMedium,
    color: 'white',
  },
  animatedBox: {
    width: '100px',
    height: '100px',
    background: 'linear-gradient(45deg, #0078d4, #106ebe)',
    borderRadius: '50%',
    margin: '0 auto',
    animation: 'pulse 2s ease-in-out infinite',
  },
});

const Dashboard_Test: React.FC = () => {
  const styles = useStyles();

  return (
    <div className={styles.dashboard}>
      {/* Test Header */}
      <div className={styles.teslaHeader}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <div style={{ fontSize: '48px' }}>⚡</div>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: '300', margin: '0 0 8px 0' }}>
              Tesla VPP Test Dashboard
            </h1>
            <p style={{ fontSize: '16px', opacity: 0.9, margin: 0 }}>
              Testing Basic Rendering
            </p>
          </div>
        </div>
      </div>

      {/* Test Content */}
      <Card className={styles.testCard}>
        <Text size={600} weight="bold" style={{ display: 'block', marginBottom: '16px' }}>
          🎯 Dashboard Rendering Test
        </Text>
        <Text size={400} style={{ display: 'block', marginBottom: '24px' }}>
          If you can see this, the basic rendering is working!
        </Text>
        
        <div className={styles.animatedBox}></div>
        
        <Text size={300} style={{ display: 'block', marginTop: '16px' }}>
          Animated Tesla-style element above ⬆️
        </Text>
      </Card>

      {/* Test Tesla Components Status */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
        <Card className={styles.testCard}>
          <Text weight="bold" style={{ color: '#0078d4' }}>EnergyFlowDiagram</Text>
          <Text size={300} style={{ marginTop: '8px' }}>Status: Loading...</Text>
        </Card>
        <Card className={styles.testCard}>
          <Text weight="bold" style={{ color: '#0078d4' }}>PowerMetrics</Text>
          <Text size={300} style={{ marginTop: '8px' }}>Status: Loading...</Text>
        </Card>
        <Card className={styles.testCard}>
          <Text weight="bold" style={{ color: '#0078d4' }}>RealTimeChart</Text>
          <Text size={300} style={{ marginTop: '8px' }}>Status: Loading...</Text>
        </Card>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard_Test;
