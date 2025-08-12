import React from 'react';
import { useParams } from 'react-router-dom';
import {
  makeStyles,
  tokens,
  Text,
  Card,
  Button,
  Badge,
  ProgressBar,
} from '@fluentui/react-components';
import {
  Building20Regular,
  ArrowLeft20Regular,
  Power20Regular,
  Battery020Regular,
  WeatherSunny20Regular,
  Settings20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  datacenterDetail: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    height: '100%',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  backButton: {
    padding: '8px',
  },
  datacenterInfo: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  datacenterIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '8px',
    backgroundColor: '#0078d4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  datacenterMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '24px',
    height: 'calc(100% - 100px)',
  },
  mainContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sidePanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  card: {
    padding: '24px',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
  },
  cardTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: tokens.fontWeightSemibold,
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
  },
  metricItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '16px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  metricLabel: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground2,
    fontWeight: tokens.fontWeightSemibold,
  },
  metricValue: {
    fontSize: '24px',
    fontWeight: tokens.fontWeightSemibold,
    lineHeight: '1',
  },
  metricUnit: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
  },
  statusList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  statusItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  statusLabel: {
    fontWeight: tokens.fontWeightSemibold,
  },
  controlPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  controlItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
  },
  placeholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '200px',
    color: tokens.colorNeutralForeground2,
    textAlign: 'center',
  },
});

const DatacenterDetail: React.FC = () => {
  const styles = useStyles();
  const { id } = useParams<{ id: string }>();

  // Mock datacenter data - this would come from Redux store
  const datacenter = {
    id: id || '1',
    name: 'East US 2',
    location: 'Virginia, USA',
    status: 'online' as const,
    powerConsumption: 78.3,
    capacity: 100,
    batteryLevel: 87,
    batteryCapacity: 25.5,
    batteryHealth: 94,
    renewablePercentage: 72,
    carbonIntensity: 0.38,
    uptime: 99.97,
    temperature: 22.5,
    humidity: 45,
    energySources: {
      solar: 25.8,
      wind: 12.3,
      grid: 35.2,
      battery: 5.0,
    },
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'success';
      case 'warning': return 'warning';
      case 'critical': return 'danger';
      case 'maintenance': return 'subtle';
      default: return 'subtle';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online': return 'Online';
      case 'warning': return 'Warning';
      case 'critical': return 'Critical';
      case 'maintenance': return 'Maintenance';
      default: return 'Unknown';
    }
  };

  return (
    <div className={styles.datacenterDetail}>
      <div className={styles.header}>
        <Button
          appearance="transparent"
          icon={<ArrowLeft20Regular />}
          className={styles.backButton}
        />
        
        <div className={styles.datacenterInfo}>
          <div className={styles.datacenterIcon}>
            <Building20Regular primaryFill="white" />
          </div>
          <div className={styles.datacenterMeta}>
            <Text size={500} weight="semibold">
              {datacenter.name}
            </Text>
            <Text size={300} style={{ color: tokens.colorNeutralForeground2 }}>
              {datacenter.location}
            </Text>
          </div>
          <Badge appearance="filled" color={getStatusColor(datacenter.status)}>
            {getStatusText(datacenter.status)}
          </Badge>
        </div>

        <div className={styles.actions}>
          <Button appearance="secondary" icon={<Settings20Regular />}>
            Configure
          </Button>
          <Button appearance="primary">
            Manage Power
          </Button>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.mainContent}>
          {/* Power Metrics */}
          <Card className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                <Power20Regular />
                <Text>Power Consumption</Text>
              </div>
              <Badge appearance="outline">Real-time</Badge>
            </div>
            
            <div className={styles.metricsGrid}>
              <div className={styles.metricItem}>
                <Text className={styles.metricLabel}>Current Load</Text>
                <div>
                  <span className={styles.metricValue}>{datacenter.powerConsumption}</span>
                  <span className={styles.metricUnit}> MW</span>
                </div>
                <ProgressBar value={datacenter.powerConsumption / 100} color="brand" />
              </div>
              
              <div className={styles.metricItem}>
                <Text className={styles.metricLabel}>Capacity</Text>
                <div>
                  <span className={styles.metricValue}>{datacenter.capacity}</span>
                  <span className={styles.metricUnit}> MW</span>
                </div>
                <Text size={200}>Available: {datacenter.capacity - datacenter.powerConsumption} MW</Text>
              </div>
              
              <div className={styles.metricItem}>
                <Text className={styles.metricLabel}>Renewable</Text>
                <div>
                  <span className={styles.metricValue}>{datacenter.renewablePercentage}</span>
                  <span className={styles.metricUnit}>%</span>
                </div>
                <ProgressBar value={datacenter.renewablePercentage / 100} color="success" />
              </div>
              
              <div className={styles.metricItem}>
                <Text className={styles.metricLabel}>Carbon Intensity</Text>
                <div>
                  <span className={styles.metricValue}>{datacenter.carbonIntensity}</span>
                  <span className={styles.metricUnit}> kg CO₂/kWh</span>
                </div>
                <Text size={200}>Target: 0.25 kg CO₂/kWh</Text>
              </div>
            </div>
          </Card>

          {/* Energy Sources */}
          <Card className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                <WeatherSunny20Regular />
                <Text>Energy Sources</Text>
              </div>
            </div>
            
            <div className={styles.placeholder}>
              <WeatherSunny20Regular style={{ fontSize: '48px', marginBottom: '16px' }} />
              <Text>Energy source breakdown visualization</Text>
              <Text size={200}>Solar: {datacenter.energySources.solar} MW | Wind: {datacenter.energySources.wind} MW | Grid: {datacenter.energySources.grid} MW</Text>
            </div>
          </Card>

          {/* Historical Charts */}
          <Card className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                <Text>Historical Performance</Text>
              </div>
            </div>
            
            <div className={styles.placeholder}>
              <Power20Regular style={{ fontSize: '48px', marginBottom: '16px' }} />
              <Text>24-hour power consumption and generation trends</Text>
              <Text size={200}>Interactive charts showing historical data</Text>
            </div>
          </Card>
        </div>

        <div className={styles.sidePanel}>
          {/* Battery Status */}
          <Card className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                <Battery020Regular />
                <Text>Battery Storage</Text>
              </div>
            </div>
            
            <div className={styles.statusList}>
              <div className={styles.statusItem}>
                <Text className={styles.statusLabel}>Charge Level</Text>
                <Text weight="semibold">{datacenter.batteryLevel}%</Text>
              </div>
              <ProgressBar value={datacenter.batteryLevel / 100} color="brand" />
              
              <div className={styles.statusItem}>
                <Text className={styles.statusLabel}>Capacity</Text>
                <Text weight="semibold">{datacenter.batteryCapacity} MWh</Text>
              </div>
              
              <div className={styles.statusItem}>
                <Text className={styles.statusLabel}>Health</Text>
                <Text weight="semibold">{datacenter.batteryHealth}%</Text>
              </div>
              
              <div className={styles.statusItem}>
                <Text className={styles.statusLabel}>Status</Text>
                <Badge appearance="filled" color="success">Charging</Badge>
              </div>
            </div>
          </Card>

          {/* System Status */}
          <Card className={styles.card}>
            <div className={styles.cardHeader}>
              <Text className={styles.cardTitle}>System Status</Text>
            </div>
            
            <div className={styles.statusList}>
              <div className={styles.statusItem}>
                <Text className={styles.statusLabel}>Uptime</Text>
                <Text weight="semibold">{datacenter.uptime}%</Text>
              </div>
              
              <div className={styles.statusItem}>
                <Text className={styles.statusLabel}>Temperature</Text>
                <Text weight="semibold">{datacenter.temperature}°C</Text>
              </div>
              
              <div className={styles.statusItem}>
                <Text className={styles.statusLabel}>Humidity</Text>
                <Text weight="semibold">{datacenter.humidity}%</Text>
              </div>
              
              <div className={styles.statusItem}>
                <Text className={styles.statusLabel}>Last Updated</Text>
                <Text size={200}>2 min ago</Text>
              </div>
            </div>
          </Card>

          {/* Quick Controls */}
          <Card className={styles.card}>
            <div className={styles.cardHeader}>
              <Text className={styles.cardTitle}>Quick Controls</Text>
            </div>
            
            <div className={styles.controlPanel}>
              <div className={styles.controlItem}>
                <Text>Emergency Mode</Text>
                <Button appearance="secondary" size="small">Activate</Button>
              </div>
              
              <div className={styles.controlItem}>
                <Text>Battery Override</Text>
                <Button appearance="secondary" size="small">Configure</Button>
              </div>
              
              <div className={styles.controlItem}>
                <Text>Maintenance Mode</Text>
                <Button appearance="secondary" size="small">Schedule</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DatacenterDetail;
