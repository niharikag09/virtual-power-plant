import React from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Badge,
  ProgressBar,
} from '@fluentui/react-components';
import {
  ChevronRight20Regular,
  Warning20Regular,
  Checkmark20Regular,
  Wrench20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  datacenterItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px',
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    '&:hover': {
      backgroundColor: tokens.colorNeutralBackground2,
      borderColor: tokens.colorBrandStroke1 as any,
    } as any,
  },
  datacenterInfo: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '4px',
  },
  datacenterHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusIcon: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
  },
  datacenterName: {
    fontWeight: tokens.fontWeightSemibold,
  },
  datacenterStats: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginTop: '8px',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  statLabel: {
    fontSize: '10px',
    color: tokens.colorNeutralForeground2,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
  },
  progressSection: {
    width: '120px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  progressBar: {
    width: '100%',
  },
  chevron: {
    color: tokens.colorNeutralForeground2,
  },
});

const DatacenterGrid: React.FC = () => {
  const styles = useStyles();

  // Mock datacenter data - this would come from Redux store
  const datacenters = [
    {
      id: '1',
      name: 'East US 2',
      location: 'Virginia, USA',
      status: 'healthy',
      powerConsumption: 78.3,
      capacity: 100,
      batteryLevel: 87,
      batteryCapacity: 25.5,
      renewablePercentage: 72,
      carbonIntensity: 0.38,
    },
    {
      id: '2',
      name: 'West US 3',
      location: 'Arizona, USA',
      status: 'warning',
      powerConsumption: 92.1,
      capacity: 100,
      batteryLevel: 23,
      batteryCapacity: 30.2,
      renewablePercentage: 85,
      carbonIntensity: 0.29,
    },
    {
      id: '3',
      name: 'Central US',
      location: 'Iowa, USA',
      status: 'healthy',
      powerConsumption: 65.4,
      capacity: 85,
      batteryLevel: 91,
      batteryCapacity: 28.8,
      renewablePercentage: 78,
      carbonIntensity: 0.42,
    },
    {
      id: '4',
      name: 'North Europe',
      location: 'Ireland',
      status: 'maintenance',
      powerConsumption: 0,
      capacity: 75,
      batteryLevel: 100,
      batteryCapacity: 22.0,
      renewablePercentage: 95,
      carbonIntensity: 0.12,
    },
    {
      id: '5',
      name: 'Southeast Asia',
      location: 'Singapore',
      status: 'healthy',
      powerConsumption: 84.2,
      capacity: 90,
      batteryLevel: 76,
      batteryCapacity: 26.1,
      renewablePercentage: 68,
      carbonIntensity: 0.51,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return '#107c10';
      case 'warning': return '#ffb900';
      case 'critical': return '#d13438';
      case 'maintenance': return '#8a8886';
      default: return '#8a8886';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <Checkmark20Regular color="#107c10" />;
      case 'warning': return <Warning20Regular color="#ffb900" />;
      case 'critical': return <Warning20Regular color="#d13438" />;
      case 'maintenance': return <Wrench20Regular color="#8a8886" />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'healthy': return <Badge appearance="filled" color="success">Online</Badge>;
      case 'warning': return <Badge appearance="filled" color="warning">Alert</Badge>;
      case 'critical': return <Badge appearance="filled" color="danger">Critical</Badge>;
      case 'maintenance': return <Badge appearance="outline" color="subtle">Maintenance</Badge>;
      default: return <Badge appearance="outline">Unknown</Badge>;
    }
  };

  const getProgressColor = (value: number, type: 'consumption' | 'battery') => {
    if (type === 'consumption') {
      if (value > 90) return 'error';
      if (value > 75) return 'warning';
      return 'success';
    } else {
      if (value < 20) return 'error';
      if (value < 40) return 'warning';
      return 'success';
    }
  };

  const handleDatacenterClick = (datacenterId: string) => {
    // Navigate to datacenter detail
    console.log('Navigate to datacenter:', datacenterId);
  };

  return (
    <div className={styles.container}>
      {datacenters.map((datacenter) => (
        <div
          key={datacenter.id}
          className={styles.datacenterItem}
          onClick={() => handleDatacenterClick(datacenter.id)}
        >
          <div className={styles.datacenterInfo}>
            <div className={styles.datacenterHeader}>
              <div
                className={styles.statusIcon}
                style={{ backgroundColor: getStatusColor(datacenter.status) }}
              />
              <Text className={styles.datacenterName}>
                {datacenter.name}
              </Text>
              {getStatusBadge(datacenter.status)}
            </div>
            
            <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
              {datacenter.location}
            </Text>

            <div className={styles.datacenterStats}>
              <div className={styles.statItem}>
                <Text className={styles.statLabel}>Power</Text>
                <Text className={styles.statValue}>
                  {datacenter.powerConsumption} MW
                </Text>
              </div>
              
              <div className={styles.statItem}>
                <Text className={styles.statLabel}>Battery</Text>
                <Text className={styles.statValue}>
                  {datacenter.batteryCapacity} MWh
                </Text>
              </div>
              
              <div className={styles.statItem}>
                <Text className={styles.statLabel}>Renewable</Text>
                <Text className={styles.statValue}>
                  {datacenter.renewablePercentage}%
                </Text>
              </div>
              
              <div className={styles.statItem}>
                <Text className={styles.statLabel}>Carbon</Text>
                <Text className={styles.statValue}>
                  {datacenter.carbonIntensity} kg/kWh
                </Text>
              </div>
            </div>
          </div>

          <div className={styles.progressSection}>
            <div style={{ marginBottom: '8px' }}>
              <Text size={100} style={{ color: tokens.colorNeutralForeground2 }}>
                Load: {datacenter.powerConsumption}%
              </Text>
              <ProgressBar
                className={styles.progressBar}
                value={datacenter.powerConsumption / 100}
                color={getProgressColor(datacenter.powerConsumption, 'consumption')}
              />
            </div>
            
            <div>
              <Text size={100} style={{ color: tokens.colorNeutralForeground2 }}>
                Battery: {datacenter.batteryLevel}%
              </Text>
              <ProgressBar
                className={styles.progressBar}
                value={datacenter.batteryLevel / 100}
                color={getProgressColor(datacenter.batteryLevel, 'battery')}
              />
            </div>
          </div>

          <ChevronRight20Regular className={styles.chevron} />
        </div>
      ))}
    </div>
  );
};

export default DatacenterGrid;
