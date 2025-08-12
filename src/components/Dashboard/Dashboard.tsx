import React, { useState, useEffect } from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Card,
  Button,
  Badge,
} from '@fluentui/react-components';
import {
  Power20Regular,
  Battery020Regular,
  WeatherSunny20Regular,
  BuildingMultiple20Regular,
  ArrowUp20Regular,
  ArrowDown20Regular,
} from '@fluentui/react-icons';

import EnergyFlowDiagram from './EnergyFlowDiagram';
import PowerMetrics from './PowerMetrics';
import DatacenterGrid from './DatacenterGrid';
import RealTimeChart from './RealTimeChart';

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
  teslaSection: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '24px',
    minHeight: '500px',
  },
  teslaEnergyFlow: {
    // No padding - let Tesla component handle its own styling
    position: 'relative',
  },
  teslaMetrics: {
    // No padding - let Tesla component handle its own styling
    position: 'relative',
  },
  teslaCharts: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    minHeight: '400px',
    marginTop: '24px',
  },
  teslaChart: {
    // No background, let Tesla component handle styling
    position: 'relative',
  },
  bottomSection: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    minHeight: '300px',
    marginTop: '24px',
  },
  statusCard: {
    padding: '24px',
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: tokens.borderRadiusMedium,
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
    paddingBottom: '12px',
    borderBottom: '1px solid rgba(0, 120, 212, 0.1)',
  },
  cardTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#0078d4',
    fontWeight: tokens.fontWeightSemibold,
  },
  statusOverview: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  statusItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  statusIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  statusValue: {
    fontSize: '16px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
  },
  statusLabel: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground2,
  },
  alertSection: {
    padding: '16px',
    backgroundColor: '#fff4ce',
    borderRadius: tokens.borderRadiusMedium,
    border: '1px solid #ffb900',
  },
  teslaHeader: {
    textAlign: 'center',
    marginBottom: '32px',
    padding: '20px',
    background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
    borderRadius: tokens.borderRadiusMedium,
    color: 'white',
  },
  teslaTitle: {
    fontSize: '32px',
    fontWeight: '300',
    margin: '0 0 8px 0',
    background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  teslaSubtitle: {
    fontSize: '16px',
    opacity: 0.9,
    margin: 0,
  },
});

const Dashboard: React.FC = () => {
  const styles = useStyles();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Mock real-time data - this would come from Redux store
  const systemStatus = {
    totalPowerConsumption: 247.5, // MW
    totalBatteryCapacity: 180.2, // MWh
    renewableGeneration: 89.3, // MW
    gridConnection: 'stable',
    carbonIntensity: 0.42, // kg CO2/kWh
    activeLiveDatacenters: 5,
    totalDatacenters: 6,
  };

  const alerts = [
    {
      type: 'warning',
      message: 'West US 3 approaching capacity limits',
      timestamp: '2 min ago',
    },
  ];

  return (
    <div className={styles.dashboard}>
      {/* Tesla-Style Header */}
      <div className={styles.teslaHeader}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <div style={{ fontSize: '48px' }}>⚡</div>
          <div>
            <h1 className={styles.teslaTitle}>Microsoft Virtual Power Plant</h1>
            <p className={styles.teslaSubtitle}>Tesla-Inspired Energy Management System</p>
          </div>
        </div>
        <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center', gap: '24px', fontSize: '14px' }}>
          <span>🔋 {systemStatus.totalBatteryCapacity} MWh Storage</span>
          <span>⚡ {systemStatus.totalPowerConsumption} MW Consumption</span>
          <span>🌱 {systemStatus.renewableGeneration} MW Renewable</span>
          <span>🏢 {systemStatus.activeLiveDatacenters}/{systemStatus.totalDatacenters} Datacenters Online</span>
        </div>
      </div>

      {/* Tesla-Enhanced Energy Flow & Metrics */}
      <div className={styles.teslaSection}>
        <div className={styles.teslaEnergyFlow}>
          <EnergyFlowDiagram />
        </div>
        <div className={styles.teslaMetrics}>
          {/* <PowerMetrics /> */}
          <div style={{ 
            background: 'linear-gradient(135deg, #107c10 0%, #0b5a0b 100%)',
            borderRadius: '12px',
            padding: '40px',
            color: 'white',
            textAlign: 'center',
            minHeight: '400px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
            <h3 style={{ margin: '0 0 8px 0' }}>Power Metrics</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Tesla-style component loading...</p>
          </div>
        </div>
      </div>

      {/* Tesla-Enhanced Real-Time Charts */}
      <div className={styles.teslaCharts}>
        <div className={styles.teslaChart}>
          {/* <RealTimeChart 
            type="consumption" 
            title="Power Consumption Trends"
            height={350}
          /> */}
          <div style={{ 
            background: 'linear-gradient(135deg, #8764b8 0%, #5a3f7c 100%)',
            borderRadius: '12px',
            padding: '40px',
            color: 'white',
            textAlign: 'center',
            minHeight: '350px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📈</div>
            <h3 style={{ margin: '0 0 8px 0' }}>Power Consumption</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Chart component loading...</p>
          </div>
        </div>
        <div className={styles.teslaChart}>
          {/* <RealTimeChart 
            type="generation" 
            title="Renewable Generation"
            height={350}
          /> */}
          <div style={{ 
            background: 'linear-gradient(135deg, #ff8c00 0%, #cc7000 100%)',
            borderRadius: '12px',
            padding: '40px',
            color: 'white',
            textAlign: 'center',
            minHeight: '350px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌱</div>
            <h3 style={{ margin: '0 0 8px 0' }}>Renewable Generation</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Chart component loading...</p>
          </div>
        </div>
      </div>

      {/* Additional Tesla Charts */}
      <div className={styles.teslaCharts}>
        <div className={styles.teslaChart}>
          {/* <RealTimeChart 
            type="efficiency" 
            title="System Efficiency"
            height={350}
          /> */}
          <div style={{ 
            background: 'linear-gradient(135deg, #d13438 0%, #a4262c 100%)',
            borderRadius: '12px',
            padding: '40px',
            color: 'white',
            textAlign: 'center',
            minHeight: '350px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚙️</div>
            <h3 style={{ margin: '0 0 8px 0' }}>System Efficiency</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Chart component loading...</p>
          </div>
        </div>
        <div className={styles.teslaChart}>
          {/* <RealTimeChart 
            type="grid" 
            title="Grid Interaction"
            height={350}
          /> */}
          <div style={{ 
            background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
            borderRadius: '12px',
            padding: '40px',
            color: 'white',
            textAlign: 'center',
            minHeight: '350px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔌</div>
            <h3 style={{ margin: '0 0 8px 0' }}>Grid Interaction</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Chart component loading...</p>
          </div>
        </div>
      </div>

      {/* Bottom Section - Datacenter Grid & System Status */}
      <div className={styles.bottomSection}>
        <Card className={styles.statusCard}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>
              <BuildingMultiple20Regular />
              <Text size={400} weight="semibold">
                Datacenter Status
              </Text>
            </div>
            <Button appearance="transparent" size="small">
              View All
            </Button>
          </div>
          <DatacenterGrid />
        </Card>

        <Card className={styles.statusCard}>
          <div className={styles.cardHeader}>
            <Text size={400} weight="semibold">
              System Overview
            </Text>
            <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
              {currentTime.toLocaleTimeString()}
            </Text>
          </div>

          <div className={styles.statusOverview}>
            <div className={styles.statusItem}>
              <div
                className={styles.statusIcon}
                style={{ backgroundColor: '#0078d4' }}
              >
                <Power20Regular color="white" />
              </div>
              <div>
                <div className={styles.statusValue}>
                  {systemStatus.totalPowerConsumption} MW
                </div>
                <div className={styles.statusLabel}>Total Consumption</div>
              </div>
            </div>

            <div className={styles.statusItem}>
              <div
                className={styles.statusIcon}
                style={{ backgroundColor: '#8764b8' }}
              >
                <Battery020Regular color="white" />
              </div>
              <div>
                <div className={styles.statusValue}>
                  {systemStatus.totalBatteryCapacity} MWh
                </div>
                <div className={styles.statusLabel}>Battery Storage</div>
              </div>
            </div>

            <div className={styles.statusItem}>
              <div
                className={styles.statusIcon}
                style={{ backgroundColor: '#107c10' }}
              >
                <WeatherSunny20Regular color="white" />
              </div>
              <div>
                <div className={styles.statusValue}>
                  {systemStatus.renewableGeneration} MW
                </div>
                <div className={styles.statusLabel}>Renewable Gen</div>
              </div>
            </div>

            <div className={styles.statusItem}>
              <div
                className={styles.statusIcon}
                style={{ backgroundColor: '#ff8c00' }}
              >
                <BuildingMultiple20Regular color="white" />
              </div>
              <div>
                <div className={styles.statusValue}>
                  {systemStatus.activeLiveDatacenters}/{systemStatus.totalDatacenters}
                </div>
                <div className={styles.statusLabel}>Datacenters Online</div>
              </div>
            </div>
          </div>

          {alerts.length > 0 && (
            <div className={styles.alertSection}>
              <Text size={300} weight="semibold" style={{ marginBottom: '8px' }}>
                Active Alerts
              </Text>
              {alerts.map((alert, index) => (
                <div key={index} style={{ marginBottom: '4px' }}>
                  <Text size={200}>{alert.message}</Text>
                  <Text size={100} style={{ color: tokens.colorNeutralForeground2 }}>
                    {alert.timestamp}
                  </Text>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
