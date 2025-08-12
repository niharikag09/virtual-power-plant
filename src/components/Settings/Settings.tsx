import React from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Card,
  Button,
  Switch,
  Slider,
  Field,
  Input,
  Dropdown,
  Option,
} from '@fluentui/react-components';
import {
  Settings20Regular,
  Save20Regular,
  ArrowReset20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  settings: {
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
  settingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '24px',
  },
  card: {
    padding: '24px',
  },
  cardHeader: {
    marginBottom: '20px',
  },
  cardTitle: {
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: '8px',
  },
  cardDescription: {
    color: tokens.colorNeutralForeground2,
  },
  settingItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    '&:last-child': {
      borderBottom: 'none',
    },
  },
  settingLabel: {
    flex: 1,
    marginRight: '16px',
  },
  settingControl: {
    minWidth: '120px',
  },
  sliderContainer: {
    width: '200px',
  },
});

const Settings: React.FC = () => {
  const styles = useStyles();

  // Mock settings state - this would come from Redux store
  const [settings, setSettings] = React.useState({
    notifications: true,
    autoRefresh: true,
    refreshInterval: 30,
    theme: 'light',
    alertSounds: true,
    emergencyAlerts: true,
    dataRetention: 365,
    exportFormat: 'csv',
    timezone: 'UTC',
    batteryLowThreshold: 20,
    powerHighThreshold: 90,
    carbonTarget: 0.25,
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // TODO: Save settings to Redux store
    console.log('Saving settings:', settings);
  };

  const handleReset = () => {
    // TODO: Reset to default settings
    console.log('Resetting settings to defaults');
  };

  return (
    <div className={styles.settings}>
      <div className={styles.header}>
        <div className={styles.title}>
          <Settings20Regular />
          <Text size={600} weight="semibold">
            Settings & Configuration
          </Text>
        </div>
        <div className={styles.actions}>
          <Button
            appearance="secondary"
            icon={<ArrowReset20Regular />}
            onClick={handleReset}
          >
            Reset Defaults
          </Button>
          <Button
            appearance="primary"
            icon={<Save20Regular />}
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </div>
      </div>

      <div className={styles.settingsGrid}>
        {/* General Settings */}
        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>General</Text>
            <Text className={styles.cardDescription}>
              Basic application preferences and behavior
            </Text>
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Notifications</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Enable system notifications
              </Text>
            </div>
            <Switch
              checked={settings.notifications}
              onChange={(_, data) => handleSettingChange('notifications', data.checked)}
            />
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Auto Refresh</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Automatically refresh data
              </Text>
            </div>
            <Switch
              checked={settings.autoRefresh}
              onChange={(_, data) => handleSettingChange('autoRefresh', data.checked)}
            />
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Refresh Interval</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Data refresh frequency (seconds)
              </Text>
            </div>
            <div className={styles.sliderContainer}>
              <Slider
                min={5}
                max={300}
                step={5}
                value={settings.refreshInterval}
                onChange={(_, data) => handleSettingChange('refreshInterval', data.value)}
              />
              <Text size={200}>{settings.refreshInterval}s</Text>
            </div>
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Theme</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Application appearance
              </Text>
            </div>
            <div className={styles.settingControl}>
              <Dropdown
                value={settings.theme}
                onOptionSelect={(_, data) => handleSettingChange('theme', data.optionValue)}
              >
                <Option value="light">Light</Option>
                <Option value="dark">Dark</Option>
                <Option value="auto">Auto</Option>
              </Dropdown>
            </div>
          </div>
        </Card>

        {/* Alert Settings */}
        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Alerts & Monitoring</Text>
            <Text className={styles.cardDescription}>
              Configure alert thresholds and notification preferences
            </Text>
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Alert Sounds</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Play sound for alerts
              </Text>
            </div>
            <Switch
              checked={settings.alertSounds}
              onChange={(_, data) => handleSettingChange('alertSounds', data.checked)}
            />
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Emergency Alerts</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                High-priority emergency notifications
              </Text>
            </div>
            <Switch
              checked={settings.emergencyAlerts}
              onChange={(_, data) => handleSettingChange('emergencyAlerts', data.checked)}
            />
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Battery Low Threshold</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Alert when battery below this percentage
              </Text>
            </div>
            <div className={styles.sliderContainer}>
              <Slider
                min={5}
                max={50}
                step={5}
                value={settings.batteryLowThreshold}
                onChange={(_, data) => handleSettingChange('batteryLowThreshold', data.value)}
              />
              <Text size={200}>{settings.batteryLowThreshold}%</Text>
            </div>
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Power High Threshold</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Alert when power consumption above this percentage
              </Text>
            </div>
            <div className={styles.sliderContainer}>
              <Slider
                min={70}
                max={95}
                step={5}
                value={settings.powerHighThreshold}
                onChange={(_, data) => handleSettingChange('powerHighThreshold', data.value)}
              />
              <Text size={200}>{settings.powerHighThreshold}%</Text>
            </div>
          </div>
        </Card>

        {/* Data & Export Settings */}
        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Data Management</Text>
            <Text className={styles.cardDescription}>
              Configure data retention and export preferences
            </Text>
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Data Retention</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Keep historical data for (days)
              </Text>
            </div>
            <div className={styles.settingControl}>
              <Field>
                <Input
                  type="number"
                  value={settings.dataRetention.toString()}
                  onChange={(_, data) => handleSettingChange('dataRetention', parseInt(data.value))}
                />
              </Field>
            </div>
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Export Format</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Default format for data exports
              </Text>
            </div>
            <div className={styles.settingControl}>
              <Dropdown
                value={settings.exportFormat}
                onOptionSelect={(_, data) => handleSettingChange('exportFormat', data.optionValue)}
              >
                <Option value="csv">CSV</Option>
                <Option value="json">JSON</Option>
                <Option value="xlsx">Excel</Option>
              </Dropdown>
            </div>
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Timezone</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Display timezone for timestamps
              </Text>
            </div>
            <div className={styles.settingControl}>
              <Dropdown
                value={settings.timezone}
                onOptionSelect={(_, data) => handleSettingChange('timezone', data.optionValue)}
              >
                <Option value="UTC">UTC</Option>
                <Option value="EST">Eastern Time</Option>
                <Option value="PST">Pacific Time</Option>
                <Option value="CST">Central Time</Option>
              </Dropdown>
            </div>
          </div>
        </Card>

        {/* Environmental Settings */}
        <Card className={styles.card}>
          <div className={styles.cardHeader}>
            <Text className={styles.cardTitle}>Environmental Targets</Text>
            <Text className={styles.cardDescription}>
              Set sustainability goals and carbon reduction targets
            </Text>
          </div>

          <div className={styles.settingItem}>
            <div className={styles.settingLabel}>
              <Text weight="semibold">Carbon Intensity Target</Text>
              <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>
                Target carbon intensity (kg CO₂/kWh)
              </Text>
            </div>
            <div className={styles.sliderContainer}>
              <Slider
                min={0.1}
                max={0.5}
                step={0.05}
                value={settings.carbonTarget}
                onChange={(_, data) => handleSettingChange('carbonTarget', data.value)}
              />
              <Text size={200}>{settings.carbonTarget.toFixed(2)} kg/kWh</Text>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
