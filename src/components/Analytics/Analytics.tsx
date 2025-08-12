import React from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Card,
  Button,
  Badge,
} from '@fluentui/react-components';
import {
  ChartMultiple20Regular,
  Calendar20Regular,
  ArrowDownload20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  analytics: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    height: '100%',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
  },
  card: {
    padding: '24px',
    height: '300px',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
  },
  cardTitle: {
    fontWeight: tokens.fontWeightSemibold,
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

const Analytics: React.FC = () => {
  const styles = useStyles();

  return (
    <div className={styles.analytics}>
      <div className={styles.header}>
        <div className={styles.title}>
          <ChartMultiple20Regular />
          <Text size={600} weight="semibold">
            Analytics & Reporting
          </Text>
        </div>
        <div className={styles.actions}>
          <Button
            appearance="secondary"
            icon={<Calendar20Regular />}
          >
            Date Range
          </Button>
          <Button
            appearance="primary"
            icon={<ArrowDownload20Regular />}
          >
            Export Report
          </Button>
        </div>
      </div>

      <div className={styles.metricsGrid}>
        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Power Consumption Trends</Text>
            <Badge appearance="outline">Last 30 Days</Badge>
          </div>
          <div className={styles.placeholder}>
            <ChartMultiple20Regular style={{ fontSize: '48px', marginBottom: '16px' }} />
            <Text>Historical power consumption analysis</Text>
            <Text size={200}>Track consumption patterns across all datacenters</Text>
          </div>
        </Card>

        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Renewable Energy Mix</Text>
            <Badge appearance="outline">Real-time</Badge>
          </div>
          <div className={styles.placeholder}>
            <ChartMultiple20Regular style={{ fontSize: '48px', marginBottom: '16px' }} />
            <Text>Renewable vs grid energy breakdown</Text>
            <Text size={200}>Solar, wind, and battery contribution analysis</Text>
          </div>
        </Card>

        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Cost Optimization</Text>
            <Badge appearance="outline">Monthly</Badge>
          </div>
          <div className={styles.placeholder}>
            <ChartMultiple20Regular style={{ fontSize: '48px', marginBottom: '16px' }} />
            <Text>Financial impact analysis</Text>
            <Text size={200}>Cost savings and optimization opportunities</Text>
          </div>
        </Card>

        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Carbon Footprint</Text>
            <Badge appearance="outline">Weekly</Badge>
          </div>
          <div className={styles.placeholder}>
            <ChartMultiple20Regular style={{ fontSize: '48px', marginBottom: '16px' }} />
            <Text>Environmental impact tracking</Text>
            <Text size={200}>CO₂ emissions and reduction progress</Text>
          </div>
        </Card>

        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Grid Stability</Text>
            <Badge appearance="outline">Live</Badge>
          </div>
          <div className={styles.placeholder}>
            <ChartMultiple20Regular style={{ fontSize: '48px', marginBottom: '16px' }} />
            <Text>Regional grid health monitoring</Text>
            <Text size={200}>Stability metrics and demand response</Text>
          </div>
        </Card>

        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Efficiency Metrics</Text>
            <Badge appearance="outline">Daily</Badge>
          </div>
          <div className={styles.placeholder}>
            <ChartMultiple20Regular style={{ fontSize: '48px', marginBottom: '16px' }} />
            <Text>System performance analysis</Text>
            <Text size={200}>Energy efficiency and optimization insights</Text>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
