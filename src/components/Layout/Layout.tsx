import React, { useState } from 'react';
import {
  makeStyles,
  tokens,
  Button,
  Avatar,
  Text,
  Badge,
} from '@fluentui/react-components';
import {
  Navigation20Regular,
  Home20Regular,
  Building20Regular,
  ChartMultiple20Regular,
  Settings20Regular,
  Alert20Regular,
  Power20Regular,
} from '@fluentui/react-icons';

import Header from './Header';
import Sidebar from './Sidebar';
import AlertPanel from '../AlertPanel/AlertPanel';
import EnhancedDashboard from '../Dashboard/EnhancedDashboard';
import Analytics from '../Analytics/Analytics';
import Settings from '../Settings/Settings';

const useStyles = makeStyles({
  layout: {
    display: 'flex',
    height: '100vh',
    width: '100vw',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  sidebar: {
    width: '280px',
    minWidth: '280px',
    backgroundColor: tokens.colorNeutralBackground2,
    borderRight: `1px solid ${tokens.colorNeutralStroke2}`,
    display: 'flex',
    flexDirection: 'column',
    transition: 'width 0.3s ease',
  },
  sidebarCollapsed: {
    width: '60px',
    minWidth: '60px',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    padding: '0px',
    overflow: 'auto',
    backgroundColor: 'transparent', // Remove red debugging
    minHeight: '100%',
    position: 'relative',
  },
  alertBanner: {
    backgroundColor: '#fff4ce',
    borderBottom: `1px solid ${tokens.colorPaletteYellowBorder1}`,
    padding: '8px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
});

interface LayoutProps {
  children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const styles = useStyles();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [activeView, setActiveView] = useState('/dashboard');

  // Mock alert data - this would come from Redux store
  const hasAlerts = true;
  const alertCount = 3;

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleNavigation = (path: string) => {
    setActiveView(path);
  };

  const renderContent = () => {
    if (children) {
      return children;
    }

    switch (activeView) {
      case '/dashboard':
        return <EnhancedDashboard />;
      case '/analytics':
        return <Analytics />;
      case '/settings':
        return <Settings />;
      default:
        return <EnhancedDashboard />;
    }
  };

  return (
    <div className={styles.layout}>
      <div className={`${styles.sidebar} ${sidebarCollapsed ? styles.sidebarCollapsed : ''}`}>
        <Sidebar 
          collapsed={sidebarCollapsed} 
          onToggle={toggleSidebar}
          activeItem={activeView}
          onNavigation={handleNavigation}
        />
      </div>
      
      <div className={styles.main}>
        <Header onToggleSidebar={toggleSidebar} sidebarCollapsed={sidebarCollapsed} />
        
        {hasAlerts && (
          <div className={styles.alertBanner}>
            <Alert20Regular color="#8a8886" />
            <Text size={300}>
              {alertCount} active alerts require attention
            </Text>
            <Button
              appearance="transparent"
              size="small"
              onClick={() => setShowAlerts(true)}
            >
              View Details
            </Button>
          </div>
        )}
        
        <div className={styles.content}>
          {renderContent()}
        </div>
        
        {showAlerts && (
          <AlertPanel onClose={() => setShowAlerts(false)} />
        )}
      </div>
    </div>
  );
};

export default Layout;
