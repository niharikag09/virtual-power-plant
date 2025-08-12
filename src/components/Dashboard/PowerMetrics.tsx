import React, { useState, useEffect } from 'react';
import {
  makeStyles,
  tokens,
  Text,
  ProgressBar,
  Card,
  Badge,
} from '@fluentui/react-components';
import {
  ArrowUp20Regular,
  ArrowDown20Regular,
  Target20Regular,
  Flash20Regular,
  Battery0Regular,
  WeatherSunny20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    padding: '16px',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '16px',
  },
  metricCard: {
    position: 'relative',
    overflow: 'hidden',
    background: `linear-gradient(135deg, ${tokens.colorNeutralBackground1} 0%, ${tokens.colorNeutralBackground2} 100%)`,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 32px rgba(0, 120, 212, 0.15)',
    },
  },
  metricHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '12px',
  },
  metricIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
    color: 'white',
    boxShadow: '0 4px 16px rgba(0, 120, 212, 0.3)',
    animation: 'iconPulse 2s ease-in-out infinite',
  },
  metricValue: {
    fontSize: '32px',
    fontWeight: '700',
    lineHeight: '1.2',
    background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animation: 'valueGlow 3s ease-in-out infinite',
  },
  metricLabel: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground2,
    marginBottom: '8px',
  },
  metricUnit: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightRegular,
    color: tokens.colorNeutralForeground3,
    marginLeft: '4px',
  },
  progressContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  progressBar: {
    height: '8px',
    borderRadius: '4px',
    overflow: 'hidden',
    background: tokens.colorNeutralBackground4,
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
      animation: 'progressShimmer 2s linear infinite',
    },
  },
  statusBadge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '10px',
    fontWeight: tokens.fontWeightSemibold,
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(8px)',
  },
  trendIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
  },
  efficiencyRing: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: `conic-gradient(#0078d4 0deg, #0078d4 var(--efficiency-angle, 270deg), ${tokens.colorNeutralBackground4} var(--efficiency-angle, 270deg))`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: '4px',
      borderRadius: '50%',
      background: tokens.colorNeutralBackground1,
    },
  },
  efficiencyText: {
    position: 'relative',
    zIndex: 1,
    fontSize: '12px',
    fontWeight: tokens.fontWeightBold,
    color: '#0078d4',
  },
  sparklineContainer: {
    height: '40px',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  sparkline: {
    width: '100%',
    height: '100%',
    opacity: 0.7,
  },
});

interface PowerMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  progress: number;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  status: 'optimal' | 'warning' | 'critical' | 'offline';
  color: string;
  icon: React.ReactElement;
  efficiency?: number;
  sparklineData?: number[];
}

const PowerMetrics: React.FC = () => {
  const styles = useStyles();
  const [animatedValues, setAnimatedValues] = useState<{ [key: string]: number }>({});
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  // Tesla-style power metrics with real-time simulation
  const [metrics, setMetrics] = useState<PowerMetric[]>([
    {
      id: 'solar_generation',
      label: 'Solar Generation',
      value: 2500,
      unit: 'kW',
      progress: 0.75,
      trend: 'up',
      trendValue: 12.5,
      status: 'optimal',
      color: '#FFB900',
      icon: <WeatherSunny20Regular />,
      efficiency: 89,
      sparklineData: [2200, 2350, 2400, 2500, 2450, 2500, 2480, 2500],
    },
    {
      id: 'wind_generation',
      label: 'Wind Generation',
      value: 3200,
      unit: 'kW',
      progress: 0.64,
      trend: 'up',
      trendValue: 8.3,
      status: 'optimal',
      color: '#00BCF2',
      icon: <Flash20Regular />,
      efficiency: 76,
      sparklineData: [2800, 2950, 3100, 3200, 3150, 3200, 3180, 3200],
    },
    {
      id: 'battery_storage',
      label: 'Battery Storage',
      value: 85,
      unit: '% SOC',
      progress: 0.85,
      trend: 'up',
      trendValue: 2.1,
      status: 'optimal',
      color: '#107C10',
      icon: <Battery0Regular />,
      efficiency: 94,
      sparklineData: [78, 80, 82, 84, 85, 85, 85, 85],
    },
    {
      id: 'datacenter_load',
      label: 'Total Datacenter Load',
      value: 6900,
      unit: 'kW',
      progress: 0.69,
      trend: 'stable',
      trendValue: 0.8,
      status: 'optimal',
      color: '#0078D4',
      icon: <Target20Regular />,
      efficiency: 91,
      sparklineData: [6800, 6850, 6900, 6920, 6900, 6890, 6900, 6900],
    },
    {
      id: 'grid_export',
      label: 'Grid Export',
      value: 1200,
      unit: 'kW',
      progress: 0.48,
      trend: 'down',
      trendValue: -5.2,
      status: 'optimal',
      color: '#8764B8',
      icon: <ArrowUp20Regular />,
      efficiency: 88,
      sparklineData: [1400, 1350, 1300, 1250, 1200, 1180, 1200, 1200],
    },
    {
      id: 'efficiency',
      label: 'System Efficiency',
      value: 91.5,
      unit: '%',
      progress: 0.915,
      trend: 'up',
      trendValue: 1.2,
      status: 'optimal',
      color: '#00C853',
      icon: <Target20Regular />,
      efficiency: 91.5,
      sparklineData: [89, 90, 90.5, 91, 91.2, 91.5, 91.3, 91.5],
    },
  ]);

  // Tesla-style real-time data simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prevMetrics => 
        prevMetrics.map(metric => {
          // Simulate realistic fluctuations
          const baseVariation = (Math.random() - 0.5) * 0.02; // ±1% variation
          let newValue = metric.value;
          
          switch (metric.id) {
            case 'solar_generation':
              // Solar varies with time of day simulation
              const solarVariation = Math.sin(Date.now() / 10000) * 200;
              newValue = Math.max(0, 2300 + solarVariation + (Math.random() * 100));
              break;
            case 'wind_generation':
              // Wind has more random variation
              newValue = metric.value + (Math.random() - 0.5) * 200;
              newValue = Math.max(0, Math.min(5000, newValue));
              break;
            case 'battery_storage':
              // Battery slowly charges/discharges
              const batteryChange = (Math.random() - 0.5) * 0.5;
              newValue = Math.max(0, Math.min(100, metric.value + batteryChange));
              break;
            case 'datacenter_load':
              // Datacenter load is more stable with small variations
              newValue = metric.value + (Math.random() - 0.5) * 50;
              newValue = Math.max(5000, Math.min(8000, newValue));
              break;
            default:
              newValue = metric.value * (1 + baseVariation);
          }

          // Update sparkline data
          const newSparklineData = [...(metric.sparklineData || [])];
          newSparklineData.push(newValue);
          if (newSparklineData.length > 20) {
            newSparklineData.shift();
          }

          // Calculate trend
          const recentValues = newSparklineData.slice(-3);
          const avgRecent = recentValues.reduce((a, b) => a + b, 0) / recentValues.length;
          const olderValues = newSparklineData.slice(-6, -3);
          const avgOlder = olderValues.reduce((a, b) => a + b, 0) / olderValues.length;
          
          let newTrend: 'up' | 'down' | 'stable' = 'stable';
          let trendValue = ((avgRecent - avgOlder) / avgOlder) * 100;
          
          if (Math.abs(trendValue) > 1) {
            newTrend = trendValue > 0 ? 'up' : 'down';
          }

          return {
            ...metric,
            value: newValue,
            progress: Math.min(1, newValue / (metric.id === 'battery_storage' ? 100 : 10000)),
            trend: newTrend,
            trendValue,
            sparklineData: newSparklineData,
          };
        })
      );
      setLastUpdate(Date.now());
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Smooth value animations
  useEffect(() => {
    metrics.forEach(metric => {
      if (animatedValues[metric.id] !== metric.value) {
        const duration = 1000;
        const startValue = animatedValues[metric.id] || metric.value;
        const startTime = Date.now();
        
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
          
          const currentValue = startValue + (metric.value - startValue) * easeProgress;
          
          setAnimatedValues(prev => ({
            ...prev,
            [metric.id]: currentValue,
          }));
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };
        
        requestAnimationFrame(animate);
      }
    });
  }, [metrics, animatedValues]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <ArrowUp20Regular style={{ color: '#107C10' }} />;
      case 'down':
        return <ArrowDown20Regular style={{ color: '#D13438' }} />;
      default:
        return <Target20Regular style={{ color: '#8764B8' }} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
        return '#107C10';
      case 'warning':
        return '#FFB900';
      case 'critical':
        return '#D13438';
      case 'offline':
        return '#666666';
      default:
        return '#0078D4';
    }
  };

  const renderSparkline = (data: number[], color: string) => {
    if (!data || data.length < 2) return null;

    const width = 100;
    const height = 40;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className={styles.sparkline}>
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          opacity="0.8"
        />
        <circle
          cx={data.length > 1 ? ((data.length - 1) / (data.length - 1)) * width : 0}
          cy={data.length > 1 ? height - ((data[data.length - 1] - min) / range) * height : 0}
          r="2"
          fill={color}
        />
      </svg>
    );
  };

  return (
    <div className={styles.container}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <Text size={500} weight="semibold">Tesla-Style Power Metrics</Text>
        <Badge appearance="filled" color="brand" size="small">
          Live • Updated {new Date(lastUpdate).toLocaleTimeString()}
        </Badge>
      </div>
      
      <div className={styles.metricsGrid}>
        {metrics.map(metric => {
          const animatedValue = animatedValues[metric.id] || metric.value;
          const displayValue = metric.unit === '%' || metric.unit === '% SOC' 
            ? animatedValue.toFixed(1) 
            : Math.round(animatedValue).toLocaleString();
          
          return (
            <Card key={metric.id} className={styles.metricCard}>
              <div style={{ padding: '20px' }}>
                <div
                  className={styles.statusBadge}
                  style={{ color: getStatusColor(metric.status) }}
                >
                  {metric.status.toUpperCase()}
                </div>

                <div className={styles.metricHeader}>
                  <div className={styles.metricIcon} style={{ backgroundColor: metric.color }}>
                    {metric.icon}
                  </div>
                  
                  {metric.efficiency && (
                    <div 
                      className={styles.efficiencyRing}
                      style={{ '--efficiency-angle': `${metric.efficiency * 3.6}deg` } as React.CSSProperties}
                    >
                      <div className={styles.efficiencyText}>
                        {metric.efficiency.toFixed(0)}%
                      </div>
                    </div>
                  )}
                </div>

                <div className={styles.metricLabel}>{metric.label}</div>
                
                <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '12px' }}>
                  <span className={styles.metricValue}>{displayValue}</span>
                  <span className={styles.metricUnit}>{metric.unit}</span>
                </div>

                <div className={styles.progressContainer}>
                  <div className={styles.progressBar}>
                    <div 
                      className={styles.progressFill}
                      style={{ 
                        width: `${metric.progress * 100}%`,
                        background: `linear-gradient(90deg, ${metric.color}40, ${metric.color})`,
                      }}
                    />
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className={styles.trendIndicator}>
                      {getTrendIcon(metric.trend)}
                      <span style={{ 
                        color: metric.trend === 'up' ? '#107C10' : 
                               metric.trend === 'down' ? '#D13438' : '#8764B8'
                      }}>
                        {Math.abs(metric.trendValue).toFixed(1)}%
                      </span>
                    </div>
                    
                    <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
                      {(metric.progress * 100).toFixed(0)}% of capacity
                    </Text>
                  </div>
                </div>

                {/* Tesla-style sparkline */}
                {metric.sparklineData && (
                  <div className={styles.sparklineContainer} style={{ marginTop: '12px' }}>
                    {renderSparkline(metric.sparklineData, metric.color)}
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Tesla-style CSS animations */}
      <style>{`
        @keyframes iconPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes valueGlow {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.1); }
        }
        
        @keyframes progressShimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default PowerMetrics;
