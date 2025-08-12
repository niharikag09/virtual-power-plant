import React, { useState } from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Tab,
  TabList,
  TabValue,
  Card,
} from '@fluentui/react-components';
import {
  Home20Regular,
  ChartMultiple20Regular,
  Settings20Regular,
  Building20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  header: {
    background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
    padding: '24px',
    color: 'white',
    textAlign: 'center',
  },
  title: {
    fontSize: '32px',
    fontWeight: '300',
    margin: '0 0 8px 0',
  },
  subtitle: {
    fontSize: '16px',
    opacity: 0.9,
    margin: 0,
  },
  sidebar: {
    width: '280px',
    backgroundColor: tokens.colorNeutralBackground2,
    borderRight: `1px solid ${tokens.colorNeutralStroke2}`,
    display: 'flex',
    flexDirection: 'column',
    padding: '16px',
  },
  mainContent: {
    display: 'flex',
    flex: 1,
  },
  contentArea: {
    flex: 1,
    padding: '24px',
    overflow: 'auto',
  },
  tabContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    marginTop: '24px',
  },
  card: {
    padding: '24px',
    minHeight: '300px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  navItem: {
    width: '100%',
    justifyContent: 'flex-start',
    padding: '12px',
    marginBottom: '8px',
    borderRadius: tokens.borderRadiusMedium,
  },
  navItemActive: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
  },
});

const TabbedApp: React.FC = () => {
  const styles = useStyles();
  const [selectedTab, setSelectedTab] = useState<TabValue>('dashboard');

  const navigationItems = [
    { key: 'dashboard', label: 'Dashboard', icon: Home20Regular },
    { key: 'analytics', label: 'Analytics', icon: ChartMultiple20Regular },
    { key: 'datacenters', label: 'Datacenters', icon: Building20Regular },
    { key: 'settings', label: 'Settings', icon: Settings20Regular },
  ];

  const renderTabContent = () => {
    switch (selectedTab) {
      case 'dashboard':
        return (
          <>
            <Card className={styles.card} style={{ background: 'linear-gradient(135deg, #e74856 0%, #c4384d 100%)', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚡</div>
              <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>Energy Flow</Text>
              <Text style={{ color: 'white', opacity: 0.8, marginTop: '8px' }}>247.5 MW Current</Text>
            </Card>
            <Card className={styles.card} style={{ background: 'linear-gradient(135deg, #107c10 0%, #0b5a0b 100%)', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔋</div>
              <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>Battery Storage</Text>
              <Text style={{ color: 'white', opacity: 0.8, marginTop: '8px' }}>180.2 MWh Available</Text>
            </Card>
            <Card className={styles.card} style={{ background: 'linear-gradient(135deg, #0078d4 0%, #005a9e 100%)', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌊</div>
              <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>Renewable Sources</Text>
              <Text style={{ color: 'white', opacity: 0.8, marginTop: '8px' }}>89.3 MW Generated</Text>
            </Card>
            <Card className={styles.card} style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
              <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>Grid Efficiency</Text>
              <Text style={{ color: 'white', opacity: 0.8, marginTop: '8px' }}>94.2% System Performance</Text>
            </Card>
          </>
        );
      case 'analytics':
        return (
          <>
            <Card className={styles.card} style={{ background: 'linear-gradient(135deg, #ff8c00 0%, #cc7000 100%)', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📈</div>
              <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>Power Trends</Text>
              <Text style={{ color: 'white', opacity: 0.8, marginTop: '8px' }}>24h Analytics</Text>
            </Card>
            <Card className={styles.card} style={{ background: 'linear-gradient(135deg, #8764b8 0%, #5a3f7c 100%)', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚙️</div>
              <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>Performance</Text>
              <Text style={{ color: 'white', opacity: 0.8, marginTop: '8px' }}>System Metrics</Text>
            </Card>
            <Card className={styles.card} style={{ background: 'linear-gradient(135deg, #d13438 0%, #a4262c 100%)', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
              <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>Reports</Text>
              <Text style={{ color: 'white', opacity: 0.8, marginTop: '8px' }}>Custom Analytics</Text>
            </Card>
            <Card className={styles.card} style={{ background: 'linear-gradient(135deg, #00BCF2 0%, #0078d4 100%)', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <Text size={500} style={{ color: 'white', fontWeight: 'bold' }}>Insights</Text>
              <Text style={{ color: 'white', opacity: 0.8, marginTop: '8px' }}>AI Predictions</Text>
            </Card>
          </>
        );
      case 'datacenters':
        return (
          <>
            <Card className={styles.card}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏢</div>
              <Text size={500} style={{ fontWeight: 'bold' }}>East US 2</Text>
              <Text style={{ color: '#107c10', marginTop: '8px' }}>Healthy - 78% Load</Text>
            </Card>
            <Card className={styles.card}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏢</div>
              <Text size={500} style={{ fontWeight: 'bold' }}>West US 3</Text>
              <Text style={{ color: '#ffb900', marginTop: '8px' }}>Warning - 92% Load</Text>
            </Card>
            <Card className={styles.card}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏢</div>
              <Text size={500} style={{ fontWeight: 'bold' }}>Central US</Text>
              <Text style={{ color: '#107c10', marginTop: '8px' }}>Healthy - 65% Load</Text>
            </Card>
            <Card className={styles.card}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏢</div>
              <Text size={500} style={{ fontWeight: 'bold' }}>North Europe</Text>
              <Text style={{ color: '#8a8886', marginTop: '8px' }}>Maintenance - 0% Load</Text>
            </Card>
          </>
        );
      case 'settings':
        return (
          <>
            <Card className={styles.card}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚙️</div>
              <Text size={500} style={{ fontWeight: 'bold' }}>System Config</Text>
              <Text style={{ opacity: 0.7, marginTop: '8px' }}>Global Settings</Text>
            </Card>
            <Card className={styles.card}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔐</div>
              <Text size={500} style={{ fontWeight: 'bold' }}>Security</Text>
              <Text style={{ opacity: 0.7, marginTop: '8px' }}>Access Control</Text>
            </Card>
            <Card className={styles.card}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
              <Text size={500} style={{ fontWeight: 'bold' }}>Monitoring</Text>
              <Text style={{ opacity: 0.7, marginTop: '8px' }}>Alerts & Logs</Text>
            </Card>
            <Card className={styles.card}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔧</div>
              <Text size={500} style={{ fontWeight: 'bold' }}>Maintenance</Text>
              <Text style={{ opacity: 0.7, marginTop: '8px' }}>System Health</Text>
            </Card>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Virtual Power Plant - Advanced Mode</h1>
        <p className={styles.subtitle}>Real-time Energy Management & Grid Integration</p>
      </div>
      
      <div className={styles.mainContent}>
        <div className={styles.sidebar}>
          <Text size={400} style={{ marginBottom: '16px', fontWeight: 'bold' }}>Navigation</Text>
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = selectedTab === item.key;
            
            return (
              <button
                key={item.key}
                onClick={() => setSelectedTab(item.key)}
                className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                style={{
                  border: 'none',
                  background: isActive ? tokens.colorBrandBackground : 'transparent',
                  color: isActive ? tokens.colorNeutralForegroundOnBrand : tokens.colorNeutralForeground1,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <IconComponent />
                {item.label}
              </button>
            );
          })}
        </div>
        
        <div className={styles.contentArea}>
          <Text as="h2" size={600} style={{ marginBottom: '8px' }}>
            {navigationItems.find(item => item.key === selectedTab)?.label}
          </Text>
          <Text style={{ opacity: 0.7, marginBottom: '24px' }}>
            {selectedTab === 'dashboard' && 'Real-time system overview and key metrics'}
            {selectedTab === 'analytics' && 'Detailed performance analytics and insights'}
            {selectedTab === 'datacenters' && 'Datacenter status and management'}
            {selectedTab === 'settings' && 'System configuration and maintenance'}
          </Text>
          
          <div className={styles.tabContent}>
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabbedApp;
