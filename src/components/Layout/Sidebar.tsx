import React, { useState } from 'react';
import {
  makeStyles,
  tokens,
  Button,
  Text,
  Badge,
  Tooltip,
} from '@fluentui/react-components';
import {
  Home20Regular,
  Home20Filled,
  Building20Regular,
  Building20Filled,
  ChartMultiple20Regular,
  ChartMultiple20Filled,
  Settings20Regular,
  Settings20Filled,
  ChevronLeft20Regular,
  ChevronRight20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  sidebar: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: tokens.colorNeutralBackground2,
  },
  header: {
    padding: '16px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  collapseButton: {
    marginLeft: 'auto',
  },
  navigation: {
    flex: 1,
    padding: '16px 8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  navItem: {
    width: '100%',
    justifyContent: 'flex-start',
    padding: '8px 12px',
    borderRadius: tokens.borderRadiusMedium,
    transition: 'all 0.2s ease',
    position: 'relative',
  },
  navItemActive: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
  },
  navItemIcon: {
    marginRight: '12px',
  },
  navItemCollapsed: {
    padding: '8px',
    justifyContent: 'center',
  },
  footer: {
    padding: '16px',
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  datacenterList: {
    marginTop: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  datacenterItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 12px',
    borderRadius: tokens.borderRadiusSmall,
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    '&:hover': {
      backgroundColor: tokens.colorNeutralBackground3,
    },
  },
  datacenterStatus: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    marginRight: '8px',
  },
  datacenterName: {
    flex: 1,
    fontSize: '12px',
  },
  datacenterLoad: {
    fontSize: '10px',
    color: tokens.colorNeutralForeground2,
  },
});

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  activeItem?: string;
  onNavigation?: (path: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, activeItem = '/dashboard', onNavigation }) => {
  const styles = useStyles();

  // Mock datacenter data - this would come from Redux store
  const datacenters = [
    { id: '1', name: 'East US 2', status: 'healthy', load: 78 },
    { id: '2', name: 'West US 3', status: 'warning', load: 92 },
    { id: '3', name: 'Central US', status: 'healthy', load: 65 },
    { id: '4', name: 'North Europe', status: 'maintenance', load: 0 },
    { id: '5', name: 'Southeast Asia', status: 'healthy', load: 84 },
  ];

  const navigationItems = [
    {
      key: '/dashboard',
      label: 'Dashboard',
      icon: Home20Regular,
      iconFilled: Home20Filled,
    },
    {
      key: '/analytics',
      label: 'Analytics',
      icon: ChartMultiple20Regular,
      iconFilled: ChartMultiple20Filled,
    },
    {
      key: '/settings',
      label: 'Settings',
      icon: Settings20Regular,
      iconFilled: Settings20Filled,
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

  const handleNavigation = (path: string) => {
    if (onNavigation) {
      onNavigation(path);
    }
    console.log(`Navigation to: ${path}`);
  };

  const handleDatacenterClick = (datacenterId: string) => {
    console.log(`Datacenter selected: ${datacenterId}`);
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        {!collapsed && (
          <Text weight="semibold" size={300}>
            Control Center
          </Text>
        )}
        <Tooltip content={collapsed ? "Expand" : "Collapse"} relationship="label">
          <Button
            appearance="transparent"
            icon={collapsed ? <ChevronRight20Regular /> : <ChevronLeft20Regular />}
            onClick={onToggle}
            className={styles.collapseButton}
          />
        </Tooltip>
      </div>

      <nav className={styles.navigation}>
        {navigationItems.map((item) => {
          const isActive = activeItem === item.key;
          const IconComponent = isActive ? item.iconFilled : item.icon;
          
          return collapsed ? (
            <Tooltip key={item.key} content={item.label} relationship="label">
              <Button
                appearance="transparent"
                icon={<IconComponent />}
                onClick={() => handleNavigation(item.key)}
                className={[
                  styles.navItem,
                  collapsed && styles.navItemCollapsed,
                  isActive && styles.navItemActive
                ].filter(Boolean).join(' ')}
              >
                {!collapsed && item.label}
              </Button>
            </Tooltip>
          ) : (
            <Button
              key={item.key}
              appearance="transparent"
              icon={<IconComponent />}
              onClick={() => handleNavigation(item.key)}
              className={[
                styles.navItem,
                collapsed && styles.navItemCollapsed,
                isActive && styles.navItemActive
              ].filter(Boolean).join(' ')}
            >
              {!collapsed && item.label}
            </Button>
          );
        })}

        {!collapsed && (
          <div className={styles.datacenterList}>
            <Text size={200} weight="semibold" style={{ marginBottom: '8px' }}>
              Datacenters
            </Text>
            {datacenters.map((datacenter) => (
              <div
                key={datacenter.id}
                className={styles.datacenterItem}
                onClick={() => handleDatacenterClick(datacenter.id)}
              >
                <div
                  className={styles.datacenterStatus}
                  style={{ backgroundColor: getStatusColor(datacenter.status) }}
                />
                <Text className={styles.datacenterName}>
                  {datacenter.name}
                </Text>
                <Text className={styles.datacenterLoad}>
                  {datacenter.load}%
                </Text>
              </div>
            ))}
          </div>
        )}
      </nav>

      {!collapsed && (
        <div className={styles.footer}>
          <Text size={100} style={{ color: tokens.colorNeutralForeground2 }}>
            Microsoft Virtual Power Plant v1.0
          </Text>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
