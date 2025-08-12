import React from 'react';
import {
  makeStyles,
  tokens,
  Button,
  Text,
  Card,
} from '@fluentui/react-components';
import {
  Dismiss20Regular,
  Warning20Regular,
  ErrorCircle20Regular,
  Info20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 2000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    width: '480px',
    maxWidth: '90vw',
    maxHeight: '80vh',
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: tokens.shadow64,
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    padding: '20px 24px 16px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    padding: '16px 24px 24px',
    overflow: 'auto',
  },
  alertList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  alertItem: {
    padding: '16px',
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    display: 'flex',
    gap: '12px',
  },
  alertIcon: {
    flexShrink: 0,
    marginTop: '2px',
  },
  alertContent: {
    flex: 1,
  },
  alertHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '4px',
  },
  alertActions: {
    marginTop: '12px',
    display: 'flex',
    gap: '8px',
  },
});

interface AlertPanelProps {
  onClose: () => void;
}

const AlertPanel: React.FC<AlertPanelProps> = ({ onClose }) => {
  const styles = useStyles();

  // Mock alert data - this would come from Redux store
  const alerts = [
    {
      id: '1',
      type: 'warning' as const,
      title: 'High Power Consumption',
      message: 'West US 3 datacenter is consuming 92% of available capacity',
      datacenter: 'West US 3',
      timestamp: '2 minutes ago',
      acknowledged: false,
    },
    {
      id: '2',
      type: 'critical' as const,
      title: 'Battery Level Critical',
      message: 'East US 2 battery storage below 15% capacity',
      datacenter: 'East US 2',
      timestamp: '5 minutes ago',
      acknowledged: false,
    },
    {
      id: '3',
      type: 'info' as const,
      title: 'Maintenance Window',
      message: 'North Europe datacenter scheduled maintenance starting in 2 hours',
      datacenter: 'North Europe',
      timestamp: '1 hour ago',
      acknowledged: true,
    },
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <Warning20Regular color="#ffb900" />;
      case 'critical':
        return <ErrorCircle20Regular color="#d13438" />;
      case 'info':
        return <Info20Regular color="#0078d4" />;
      default:
        return <Info20Regular />;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning':
        return { backgroundColor: '#fff4ce', borderColor: '#ffb900' };
      case 'critical':
        return { backgroundColor: '#fdf3f4', borderColor: '#d13438' };
      case 'info':
        return { backgroundColor: '#f3f9ff', borderColor: '#0078d4' };
      default:
        return {};
    }
  };

  const handleAcknowledge = (alertId: string) => {
    // TODO: Implement acknowledge functionality
    console.log('Acknowledge alert:', alertId);
  };

  const handleDismiss = (alertId: string) => {
    // TODO: Implement dismiss functionality
    console.log('Dismiss alert:', alertId);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <Text size={500} weight="semibold">
            Active Alerts
          </Text>
          <Button
            appearance="transparent"
            icon={<Dismiss20Regular />}
            onClick={onClose}
          />
        </div>

        <div className={styles.content}>
          <div className={styles.alertList}>
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={styles.alertItem}
                style={getAlertColor(alert.type)}
              >
                <div className={styles.alertIcon}>
                  {getAlertIcon(alert.type)}
                </div>
                
                <div className={styles.alertContent}>
                  <div className={styles.alertHeader}>
                    <Text weight="semibold" size={300}>
                      {alert.title}
                    </Text>
                    <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                      {alert.timestamp}
                    </Text>
                  </div>
                  
                  <Text size={300}>{alert.message}</Text>
                  
                  <Text size={200} style={{ color: tokens.colorNeutralForeground2, marginTop: '4px' }}>
                    Datacenter: {alert.datacenter}
                  </Text>

                  {!alert.acknowledged && (
                    <div className={styles.alertActions}>
                      <Button
                        size="small"
                        onClick={() => handleAcknowledge(alert.id)}
                      >
                        Acknowledge
                      </Button>
                      <Button
                        size="small"
                        appearance="secondary"
                        onClick={() => handleDismiss(alert.id)}
                      >
                        Dismiss
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertPanel;
