import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Card,
  Badge,
  Tooltip,
} from '@fluentui/react-components';

// Tesla-inspired energy flow with advanced animations
const useStyles = makeStyles({
  container: {
    flex: 1,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusMedium,
    overflow: 'hidden',
    minHeight: '400px',
    cursor: 'grab',
    '&:active': {
      cursor: 'grabbing',
    },
  },
  energyCanvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  },
  energyNode: {
    position: 'absolute',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: 10,
    '&:hover': {
      transform: 'scale(1.1)',
      zIndex: 20,
    },
  },
  nodeIcon: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    color: 'white',
    boxShadow: `0 8px 32px rgba(0, 120, 212, 0.3)`,
    position: 'relative',
    border: '3px solid rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: '-2px',
      left: '-2px',
      right: '-2px',
      bottom: '-2px',
      borderRadius: '50%',
      background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%)',
      animation: 'nodeGlow 3s ease-in-out infinite',
    },
  },
  centralHub: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #0078d4 0%, #106ebe 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    color: 'white',
    boxShadow: `0 16px 64px rgba(0, 120, 212, 0.4)`,
    border: '4px solid rgba(255, 255, 255, 0.3)',
    zIndex: 5,
    animation: 'hubPulse 4s ease-in-out infinite',
  },
  energyFlow: {
    position: 'absolute',
    pointerEvents: 'none',
    zIndex: 1,
  },
  flowParticle: {
    position: 'absolute',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#00bcf2',
    boxShadow: '0 0 12px #00bcf2',
    animation: 'particleFlow 2s linear infinite',
  },
  nodeLabel: {
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
    textAlign: 'center',
    color: tokens.colorNeutralForeground2,
    background: 'rgba(255, 255, 255, 0.9)',
    padding: '4px 8px',
    borderRadius: '12px',
    backdropFilter: 'blur(8px)',
  },
  nodeValue: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
    background: 'rgba(255, 255, 255, 0.95)',
    padding: '2px 8px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  pulseRing: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    borderRadius: '50%',
    border: '2px solid rgba(0, 188, 242, 0.3)',
    animation: 'pulseExpand 3s ease-out infinite',
    pointerEvents: 'none',
  },
  statusIndicator: {
    position: 'absolute',
    top: '-5px',
    right: '-5px',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    border: '2px solid white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
  },
  energyStats: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    background: 'rgba(255, 255, 255, 0.95)',
    padding: '12px',
    borderRadius: '8px',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    zIndex: 15,
  },
});

// Tesla-inspired energy nodes with animations and particle effects
interface EnergyNode {
  id: string;
  label: string;
  value: number;
  unit: string;
  color: string;
  icon: string;
  position: { x: number; y: number };
  status: 'active' | 'idle' | 'charging' | 'discharging' | 'standby';
  type: 'renewable' | 'storage' | 'datacenter' | 'grid';
}

interface EnergyFlow {
  from: string;
  to: string;
  power: number;
  direction: 'in' | 'out';
  particles: Array<{ id: number; progress: number; size: number; opacity: number }>;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

const EnergyFlowDiagram: React.FC = () => {
  const styles = useStyles();
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [flows, setFlows] = useState<EnergyFlow[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [animationFrame, setAnimationFrame] = useState(0);
  const [totalPowerIn, setTotalPowerIn] = useState(0);
  const [totalPowerOut, setTotalPowerOut] = useState(0);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Tesla-inspired energy nodes for Microsoft datacenters
  const energyNodes: EnergyNode[] = [
    {
      id: 'solar',
      label: 'Solar Array',
      value: 2.5,
      unit: 'MW',
      color: '#FFB900',
      icon: '☀️',
      position: { x: 15, y: 20 },
      status: 'active',
      type: 'renewable',
    },
    {
      id: 'wind',
      label: 'Wind Farm',
      value: 3.2,
      unit: 'MW',
      color: '#00BCF2',
      icon: '💨',
      position: { x: 85, y: 25 },
      status: 'active',
      type: 'renewable',
    },
    {
      id: 'battery',
      label: 'Powerwall',
      value: 85,
      unit: '% SOC',
      color: '#107C10',
      icon: '🔋',
      position: { x: 20, y: 75 },
      status: 'charging',
      type: 'storage',
    },
    {
      id: 'datacenter1',
      label: 'Datacenter West',
      value: 4.1,
      unit: 'MW',
      color: '#0078D4',
      icon: '🏢',
      position: { x: 75, y: 70 },
      status: 'active',
      type: 'datacenter',
    },
    {
      id: 'datacenter2',
      label: 'Datacenter East',
      value: 2.8,
      unit: 'MW',
      color: '#0078D4',
      icon: '🏢',
      position: { x: 85, y: 75 },
      status: 'active',
      type: 'datacenter',
    },
    {
      id: 'grid',
      label: 'Smart Grid',
      value: 1.8,
      unit: 'MW',
      color: '#8764B8',
      icon: '⚡',
      position: { x: 50, y: 10 },
      status: 'standby',
      type: 'grid',
    },
  ];

  // Animation loop for Tesla-style particle effects
  useEffect(() => {
    const animate = () => {
      setAnimationFrame(prev => prev + 1);
      
      // Update particle positions with physics
      setParticles(prevParticles => 
        prevParticles
          .map(particle => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            life: particle.life - 1,
            vx: particle.vx * 0.98, // Friction
            vy: particle.vy * 0.98,
          }))
          .filter(particle => particle.life > 0)
      );
      
      // Update flow particles
      setFlows(prevFlows => 
        prevFlows.map(flow => ({
          ...flow,
          particles: flow.particles.map(particle => ({
            ...particle,
            progress: (particle.progress + 0.015) % 1,
            opacity: Math.sin(particle.progress * Math.PI) * 0.8 + 0.2,
          })),
        }))
      );
    };

    const interval = setInterval(animate, 50);
    return () => clearInterval(interval);
  }, []);

  // Initialize energy flows with Tesla-style particle effects
  useEffect(() => {
    const initialFlows: EnergyFlow[] = [
      {
        from: 'solar',
        to: 'centralHub',
        power: 2.5,
        direction: 'in',
        particles: Array.from({ length: 3 }, (_, i) => ({
          id: i,
          progress: i * 0.33,
          size: Math.random() * 3 + 2,
          opacity: 0.8,
        })),
      },
      {
        from: 'wind',
        to: 'centralHub',
        power: 3.2,
        direction: 'in',
        particles: Array.from({ length: 4 }, (_, i) => ({
          id: i,
          progress: i * 0.25,
          size: Math.random() * 3 + 2,
          opacity: 0.8,
        })),
      },
      {
        from: 'centralHub',
        to: 'datacenter1',
        power: 4.1,
        direction: 'out',
        particles: Array.from({ length: 5 }, (_, i) => ({
          id: i,
          progress: i * 0.2,
          size: Math.random() * 3 + 2,
          opacity: 0.8,
        })),
      },
      {
        from: 'centralHub',
        to: 'datacenter2',
        power: 2.8,
        direction: 'out',
        particles: Array.from({ length: 3 }, (_, i) => ({
          id: i,
          progress: i * 0.33,
          size: Math.random() * 3 + 2,
          opacity: 0.8,
        })),
      },
      {
        from: 'battery',
        to: 'centralHub',
        power: 1.2,
        direction: 'in',
        particles: Array.from({ length: 2 }, (_, i) => ({
          id: i,
          progress: i * 0.5,
          size: Math.random() * 3 + 2,
          opacity: 0.8,
        })),
      },
    ];
    
    setFlows(initialFlows);
    
    // Calculate totals
    const powerIn = initialFlows
      .filter(f => f.direction === 'in')
      .reduce((sum, f) => sum + f.power, 0);
    const powerOut = initialFlows
      .filter(f => f.direction === 'out')
      .reduce((sum, f) => sum + f.power, 0);
    
    setTotalPowerIn(powerIn);
    setTotalPowerOut(powerOut);
  }, []);

  // Calculate flow path between nodes using SVG paths
  const getFlowPath = useCallback((fromId: string, toId: string) => {
    const fromNode = fromId === 'centralHub' 
      ? { position: { x: 50, y: 50 } }
      : energyNodes.find(node => node.id === fromId);
    const toNode = toId === 'centralHub'
      ? { position: { x: 50, y: 50 } }
      : energyNodes.find(node => node.id === toId);
    
    if (!fromNode || !toNode) return '';

    const fromX = fromNode.position.x;
    const fromY = fromNode.position.y;
    const toX = toNode.position.x;
    const toY = toNode.position.y;

    // Create curved path for Tesla-style energy flow
    const midX = (fromX + toX) / 2;
    const midY = (fromY + toY) / 2 - 10; // Slight curve

    return `M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`;
  }, [energyNodes]);

  // Get status color for nodes
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#107C10';
      case 'charging': return '#FFB900';
      case 'discharging': return '#FF8C00';
      case 'standby': return '#8764B8';
      default: return '#666666';
    }
  };

  // Handle node click interactions
  const handleNodeClick = (nodeId: string) => {
    setSelectedNode(selectedNode === nodeId ? null : nodeId);
    
    // Create burst effect
    const node = energyNodes.find(n => n.id === nodeId);
    if (node && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const centerX = (node.position.x / 100) * rect.width;
      const centerY = (node.position.y / 100) * rect.height;
      
      // Add burst particles
      const burstParticles: Particle[] = Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const speed = 2 + Math.random() * 3;
        return {
          id: Date.now() + i,
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 30,
          maxLife: 30,
          color: node.color,
        };
      });
      
      setParticles(prev => [...prev, ...burstParticles]);
    }
  };

  return (
    <Card className={styles.container}>
      {/* Tesla-style energy statistics */}
      <div className={styles.energyStats}>
        <Text size={200} weight="semibold">Energy Flow</Text>
        <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
          <div>
            <Text size={100} style={{ color: '#107C10' }}>IN: {totalPowerIn.toFixed(1)} MW</Text>
          </div>
          <div>
            <Text size={100} style={{ color: '#FF8C00' }}>OUT: {totalPowerOut.toFixed(1)} MW</Text>
          </div>
          <div>
            <Text size={100} style={{ color: totalPowerIn > totalPowerOut ? '#107C10' : '#FF8C00' }}>
              NET: {(totalPowerIn - totalPowerOut).toFixed(1)} MW
            </Text>
          </div>
        </div>
      </div>

      {/* Tesla-style animated background canvas */}
      <div ref={canvasRef} className={styles.energyCanvas}>
        <svg
          width="100%"
          height="100%"
          style={{ position: 'absolute', top: 0, left: 0 }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0, 188, 242, 0)" />
              <stop offset="50%" stopColor="rgba(0, 188, 242, 1)" />
              <stop offset="100%" stopColor="rgba(0, 188, 242, 0)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Render energy flow paths */}
          {flows.map(flow => (
            <path
              key={`${flow.from}-${flow.to}`}
              d={getFlowPath(flow.from, flow.to)}
              stroke="url(#flowGradient)"
              strokeWidth="0.8"
              fill="none"
              filter="url(#glow)"
              style={{
                strokeDasharray: '3,3',
                strokeDashoffset: (animationFrame * 0.2) % 6,
                opacity: 0.8,
              }}
            />
          ))}
        </svg>

        {/* Tesla-style particle effects */}
        {flows.map(flow => 
          flow.particles.map(particle => {
            const path = getFlowPath(flow.from, flow.to);
            if (!path || !canvasRef.current) return null;

            const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            pathElement.setAttribute('d', path);
            const totalLength = pathElement.getTotalLength();
            const point = pathElement.getPointAtLength(totalLength * particle.progress);

            return (
              <div
                key={`${flow.from}-${flow.to}-${particle.id}`}
                className={styles.flowParticle}
                style={{
                  left: `${point.x}%`,
                  top: `${point.y}%`,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  opacity: particle.opacity,
                  background: flow.direction === 'in' ? '#00BCF2' : '#FFB900',
                  boxShadow: `0 0 ${particle.size * 2}px ${flow.direction === 'in' ? '#00BCF2' : '#FFB900'}`,
                }}
              />
            );
          })
        )}

        {/* Burst particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            style={{
              position: 'absolute',
              left: particle.x,
              top: particle.y,
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: particle.color,
              opacity: particle.life / particle.maxLife,
              pointerEvents: 'none',
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>

      {/* Central hub with Tesla-inspired pulsing animation */}
      <div className={styles.centralHub}>
        <Text style={{ fontSize: '20px', marginBottom: '4px' }}>⚡</Text>
        <Text size={200} weight="semibold">VPP</Text>
        <Text size={100}>HUB</Text>
      </div>

      {/* Pulse rings around central hub */}
      {[0, 1, 2].map(index => (
        <div
          key={index}
          className={styles.pulseRing}
          style={{
            animationDelay: `${index * 1}s`,
            width: `${140 + index * 20}px`,
            height: `${140 + index * 20}px`,
          }}
        />
      ))}

      {/* Energy nodes with Tesla-style interactions */}
      {energyNodes.map(node => (
        <Tooltip
          key={node.id}
          content={
            <div>
              <Text weight="semibold">{node.label}</Text>
              <br />
              <Text size={200}>
                {node.value} {node.unit}
              </Text>
              <br />
              <Badge 
                appearance="filled" 
                color={node.status === 'active' ? 'success' : 
                      node.status === 'charging' ? 'warning' : 
                      'brand'}
              >
                {node.status}
              </Badge>
              <br />
              <Text size={100} style={{ opacity: 0.7 }}>
                Type: {node.type}
              </Text>
            </div>
          }
          relationship="description"
        >
          <div
            className={styles.energyNode}
            style={{
              left: `${node.position.x}%`,
              top: `${node.position.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            onClick={() => handleNodeClick(node.id)}
          >
            <div
              className={styles.nodeIcon}
              style={{
                background: `linear-gradient(135deg, ${node.color} 0%, ${node.color}CC 100%)`,
                boxShadow: selectedNode === node.id 
                  ? `0 0 30px ${node.color}80` 
                  : `0 8px 32px ${node.color}40`,
                transform: selectedNode === node.id ? 'scale(1.1)' : 'scale(1)',
              }}
            >
              <Text style={{ fontSize: '28px' }}>{node.icon}</Text>
              <div
                className={styles.statusIndicator}
                style={{
                  backgroundColor: getStatusColor(node.status),
                }}
              />
            </div>
            <div className={styles.nodeLabel}>{node.label}</div>
            <div className={styles.nodeValue}>
              {node.value} {node.unit}
            </div>
          </div>
        </Tooltip>
      ))}

      {/* Tesla-style global CSS animations */}
      <style>{`
        @keyframes nodeGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        
        @keyframes hubPulse {
          0%, 100% { 
            transform: translate(-50%, -50%) scale(1); 
            box-shadow: 0 16px 64px rgba(0, 120, 212, 0.4); 
          }
          50% { 
            transform: translate(-50%, -50%) scale(1.05); 
            box-shadow: 0 20px 80px rgba(0, 120, 212, 0.6); 
          }
        }
        
        @keyframes particleFlow {
          0% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.5); }
        }
        
        @keyframes pulseExpand {
          0% { 
            transform: translate(-50%, -50%) scale(1); 
            opacity: 0.6; 
          }
          100% { 
            transform: translate(-50%, -50%) scale(1.8); 
            opacity: 0; 
          }
        }
      `}</style>
    </Card>
  );
};

export default EnergyFlowDiagram;
