import React from 'react';
import {
  makeStyles,
  tokens,
  Button,
  Avatar,
  Text,
  Badge,
  Tooltip,
} from '@fluentui/react-components';
import {
  Navigation20Regular,
  Power20Regular,
  Alert20Regular,
  Settings20Regular,
  PersonCircle20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  header: {
    height: '48px',
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    zIndex: 1000,
  },
  leftSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  logoIcon: {
    width: '24px',
    height: '24px',
    backgroundColor: '#0078d4',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 8px',
    borderRadius: tokens.borderRadiusSmall,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#107c10',
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
});

interface HeaderProps {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, sidebarCollapsed }) => {
  const styles = useStyles();

  return (
    <div className={styles.header}>
      <div className={styles.leftSection}>
        <Tooltip content={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"} relationship="label">
          <Button
            appearance="transparent"
            icon={<Navigation20Regular />}
            onClick={onToggleSidebar}
          />
        </Tooltip>
        
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Power20Regular color="white" />
          </div>
          <Text className={styles.title}>Microsoft Virtual Power Plant</Text>
        </div>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.statusIndicator}>
          <div className={styles.statusDot} />
          <Text size={200}>All Systems Operational</Text>
        </div>

        <Tooltip content="Alerts" relationship="label">
          <Button
            appearance="transparent"
            icon={
              <Badge appearance="filled" color="important" size="small">
                <Alert20Regular />
              </Badge>
            }
          />
        </Tooltip>

        <Tooltip content="Settings" relationship="label">
          <Button
            appearance="transparent"
            icon={<Settings20Regular />}
          />
        </Tooltip>

        <div className={styles.userSection}>
          <Avatar
            name="Energy Admin"
            size={28}
            color="colorful"
          />
          <Text size={200}>Energy Admin</Text>
        </div>
      </div>
    </div>
  );
};

export default Header;
