import React, { useState, useEffect, useRef } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from 'recharts';
import { 
  makeStyles, 
  tokens, 
  Text, 
  Button,
  Badge,
  Card,
} from '@fluentui/react-components';
import {
  PlayCircle20Regular,
  PauseCircle20Regular,
  ArrowClockwise20Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  container: {
    flex: 1,
    minHeight: '400px',
    position: 'relative',
  },
  chartCard: {
    padding: '20px',
    height: '100%',
    background: `linear-gradient(135deg, ${tokens.colorNeutralBackground1} 0%, ${tokens.colorNeutralBackground2} 100%)`,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 8px 32px rgba(0, 120, 212, 0.15)',
      transform: 'translateY(-2px)',
    },
  },
  chartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  chartTitle: {
    fontSize: '18px',
    fontWeight: tokens.fontWeightSemibold,
    background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  controlsContainer: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },
  chartContainer: {
    height: '300px',
    width: '100%',
    position: 'relative',
  },
  legendContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginTop: '12px',
    justifyContent: 'center',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 8px',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(8px)',
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    '&:hover': {
      background: 'rgba(255, 255, 255, 0.95)',
      transform: 'scale(1.05)',
    },
  },
  legendColor: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
  },
  liveIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 8px',
    borderRadius: '12px',
    background: 'rgba(16, 124, 16, 0.1)',
    border: '1px solid rgba(16, 124, 16, 0.3)',
  },
  liveDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#107C10',
    animation: 'livePulse 2s ease-in-out infinite',
  },
  tooltip: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 120, 212, 0.2)',
    borderRadius: '8px',
    padding: '12px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
  },
  zoomControls: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    display: 'flex',
    gap: '4px',
    zIndex: 10,
  },
});

interface DataPoint {
  time: string;
  timestamp: number;
  [key: string]: any;
}

interface RealTimeChartProps {
  type: 'consumption' | 'generation' | 'efficiency' | 'grid';
  height?: number;
  title?: string;
  showControls?: boolean;
}

const RealTimeChart: React.FC<RealTimeChartProps> = ({ 
  type, 
  height = 300, 
  title,
  showControls = true 
}) => {
  const styles = useStyles();
  const [isPlaying, setIsPlaying] = useState(true);
  const [data, setData] = useState<DataPoint[]>([]);
  const [selectedLines, setSelectedLines] = useState<Set<string>>(new Set());
  const [timeRange, setTimeRange] = useState('24h');
  const [zoomLevel, setZoomLevel] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Tesla-style color palette
  const colors = {
    solar: '#FFB900',
    wind: '#00BCF2', 
    hydro: '#40E0D0',
    battery: '#107C10',
    grid: '#8764B8',
    datacenter1: '#0078D4',
    datacenter2: '#005A9F',
    datacenter3: '#004578',
    efficiency: '#00C853',
    export: '#FF6B35',
    import: '#8E44AD',
  };

  // Tesla-style data series configuration
  const getDataSeries = () => {
    switch (type) {
      case 'consumption':
        return [
          { key: 'datacenter1', name: 'Datacenter West', color: colors.datacenter1 },
          { key: 'datacenter2', name: 'Datacenter East', color: colors.datacenter2 },
          { key: 'datacenter3', name: 'Datacenter Central', color: colors.datacenter3 },
        ];
      case 'generation':
        return [
          { key: 'solar', name: 'Solar Array', color: colors.solar },
          { key: 'wind', name: 'Wind Farm', color: colors.wind },
          { key: 'hydro', name: 'Hydro Plant', color: colors.hydro },
          { key: 'battery', name: 'Battery Storage', color: colors.battery },
        ];
      case 'efficiency':
        return [
          { key: 'efficiency', name: 'System Efficiency', color: colors.efficiency },
          { key: 'utilization', name: 'Capacity Utilization', color: colors.datacenter1 },
        ];
      case 'grid':
        return [
          { key: 'import', name: 'Grid Import', color: colors.import },
          { key: 'export', name: 'Grid Export', color: colors.export },
          { key: 'frequency', name: 'Grid Frequency', color: colors.grid },
        ];
      default:
        return [];
    }
  };

  // Generate Tesla-style realistic data
  const generateRealtimeData = () => {
    const now = Date.now();
    const hoursBack = timeRange === '24h' ? 24 : timeRange === '7d' ? 168 : 1;
    const interval = timeRange === '24h' ? 60 * 60 * 1000 : 
                    timeRange === '7d' ? 24 * 60 * 60 * 1000 : 
                    5 * 60 * 1000; // 5 minutes for 1h
    
    const newData: DataPoint[] = [];
    
    for (let i = hoursBack - 1; i >= 0; i--) {
      const timestamp = now - i * interval;
      const time = new Date(timestamp);
      const hour = time.getHours();
      const dayOfWeek = time.getDay();
      
      const timeLabel = timeRange === '7d' 
        ? time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : timeRange === '1h'
        ? time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        : time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      let dataPoint: DataPoint = {
        time: timeLabel,
        timestamp,
      };

      switch (type) {
        case 'consumption':
          // Tesla-style datacenter load patterns
          const baseLoad = dayOfWeek === 0 || dayOfWeek === 6 ? 0.7 : 1.0; // Weekend reduction
          const hourlyMultiplier = 0.8 + 0.4 * Math.sin((hour - 6) * Math.PI / 12); // Daily pattern
          
          dataPoint.datacenter1 = Math.max(0, (4000 + Math.sin(timestamp / 100000) * 500) * baseLoad * hourlyMultiplier + (Math.random() - 0.5) * 200);
          dataPoint.datacenter2 = Math.max(0, (3200 + Math.cos(timestamp / 120000) * 400) * baseLoad * hourlyMultiplier + (Math.random() - 0.5) * 150);
          dataPoint.datacenter3 = Math.max(0, (2800 + Math.sin(timestamp / 80000) * 300) * baseLoad * hourlyMultiplier + (Math.random() - 0.5) * 100);
          break;

        case 'generation':
          // Tesla-style renewable generation patterns
          const solarMultiplier = Math.max(0, Math.sin((hour - 6) * Math.PI / 12));
          const windVariability = 0.3 + 0.7 * Math.random();
          
          dataPoint.solar = Math.max(0, 2500 * solarMultiplier + (Math.random() - 0.5) * 200);
          dataPoint.wind = Math.max(0, 1800 * windVariability + (Math.random() - 0.5) * 300);
          dataPoint.hydro = Math.max(0, 800 + Math.sin(timestamp / 200000) * 100 + (Math.random() - 0.5) * 50);
          dataPoint.battery = Math.max(0, Math.min(100, 75 + Math.sin(timestamp / 150000) * 20 + (Math.random() - 0.5) * 5));
          break;

        case 'efficiency':
          // Tesla-style efficiency metrics
          dataPoint.efficiency = Math.max(80, Math.min(98, 91 + Math.sin(timestamp / 100000) * 3 + (Math.random() - 0.5) * 2));
          dataPoint.utilization = Math.max(60, Math.min(95, 78 + Math.cos(timestamp / 120000) * 8 + (Math.random() - 0.5) * 3));
          break;

        case 'grid':
          // Tesla-style grid interaction patterns
          const gridDemand = 0.8 + 0.4 * Math.sin((hour - 6) * Math.PI / 12);
          dataPoint.import = Math.max(0, 1200 * gridDemand + (Math.random() - 0.5) * 200);
          dataPoint.export = Math.max(0, 800 * (1 - gridDemand) + (Math.random() - 0.5) * 150);
          dataPoint.frequency = Math.max(49.8, Math.min(50.2, 50.0 + (Math.random() - 0.5) * 0.1));
          break;
      }

      newData.push(dataPoint);
    }
    
    return newData;
  };

  // Initialize data and real-time updates
  useEffect(() => {
    const initialData = generateRealtimeData();
    setData(initialData);
    
    // Initialize with all lines visible
    const series = getDataSeries();
    setSelectedLines(new Set(series.map(s => s.key)));

    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setData(prevData => {
          const newData = [...prevData];
          const lastPoint = newData[newData.length - 1];
          const now = Date.now();
          
          // Add new data point
          const newPoint = generateRealtimeData().slice(-1)[0];
          newPoint.timestamp = now;
          newPoint.time = new Date(now).toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
          });
          
          newData.push(newPoint);
          
          // Keep only recent data points
          const maxPoints = timeRange === '1h' ? 12 : timeRange === '24h' ? 24 : 168;
          if (newData.length > maxPoints) {
            newData.shift();
          }
          
          return newData;
        });
      }, timeRange === '1h' ? 5000 : 60000); // Update every 5s for 1h, 1min for others
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, timeRange, type]);

  // Custom tooltip with Tesla-style design
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div className={styles.tooltip}>
        <Text weight="semibold" size={200}>{label}</Text>
        {payload.map((entry: any, index: number) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <div 
              style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%', 
                backgroundColor: entry.color 
              }} 
            />
            <Text size={100}>
              {entry.name}: {entry.value?.toFixed(type === 'efficiency' ? 1 : 0)}
              {type === 'efficiency' ? '%' : type === 'grid' && entry.dataKey === 'frequency' ? ' Hz' : ' kW'}
            </Text>
          </div>
        ))}
      </div>
    );
  };

  const toggleLine = (lineKey: string) => {
    setSelectedLines(prev => {
      const newSet = new Set(prev);
      if (newSet.has(lineKey)) {
        newSet.delete(lineKey);
      } else {
        newSet.add(lineKey);
      }
      return newSet;
    });
  };

  const series = getDataSeries();
  const chartTitle = title || `Tesla-Style ${type.charAt(0).toUpperCase() + type.slice(1)} Monitor`;

  return (
    <Card className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Text className={styles.chartTitle}>{chartTitle}</Text>
          <div className={styles.liveIndicator}>
            <div className={styles.liveDot} />
            <Text size={100} style={{ color: '#107C10', fontWeight: tokens.fontWeightSemibold }}>
              LIVE
            </Text>
          </div>
        </div>
        
        {showControls && (
          <div className={styles.controlsContainer}>
            <Button
              size="small"
              appearance="subtle"
              icon={isPlaying ? <PauseCircle20Regular /> : <PlayCircle20Regular />}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
            
            <Button
              size="small"
              appearance="subtle"
              icon={<ArrowClockwise20Regular />}
              onClick={() => setData(generateRealtimeData())}
            >
              Refresh
            </Button>

            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              style={{ 
                padding: '4px 8px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '12px'
              }}
            >
              <option value="1h">1 Hour</option>
              <option value="24h">24 Hours</option>
              <option value="7d">7 Days</option>
            </select>
          </div>
        )}
      </div>

      <div className={styles.chartContainer} style={{ height: `${height}px` }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <defs>
              {series.map(s => (
                <linearGradient key={s.key} id={`gradient-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={s.color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={s.color} stopOpacity={0.05}/>
                </linearGradient>
              ))}
            </defs>
            
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="rgba(0, 120, 212, 0.1)"
              horizontal={true}
              vertical={false}
            />
            
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 11, fill: tokens.colorNeutralForeground3 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(0, 120, 212, 0.2)' }}
            />
            
            <YAxis 
              tick={{ fontSize: 11, fill: tokens.colorNeutralForeground3 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(0, 120, 212, 0.2)' }}
              domain={type === 'efficiency' ? [70, 100] : ['dataMin - 100', 'dataMax + 100']}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            {series.map(s => (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                stroke={s.color}
                strokeWidth={selectedLines.has(s.key) ? 2 : 0}
                fill={selectedLines.has(s.key) ? `url(#gradient-${s.key})` : 'transparent'}
                dot={false}
                isAnimationActive={true}
                animationDuration={1000}
                animationEasing="ease-in-out"
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Tesla-style interactive legend */}
      <div className={styles.legendContainer}>
        {series.map(s => (
          <div
            key={s.key}
            className={styles.legendItem}
            onClick={() => toggleLine(s.key)}
            style={{ 
              opacity: selectedLines.has(s.key) ? 1 : 0.5,
              border: selectedLines.has(s.key) ? `1px solid ${s.color}` : '1px solid transparent'
            }}
          >
            <div className={styles.legendColor} style={{ backgroundColor: s.color }} />
            <Text size={100}>{s.name}</Text>
          </div>
        ))}
      </div>

      {/* Tesla-style CSS animations */}
      <style>{`
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
      `}</style>
    </Card>
  );
};

export default RealTimeChart;
