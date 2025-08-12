# Microsoft Virtual Power Plant ⚡

> An advanced Electron application for managing Microsoft datacenter power backup systems and renewable energy integration with modern, intuitive energy flow visualizations.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Electron](https://img.shields.io/badge/electron-25.8.0-47848f.svg)
![React](https://img.shields.io/badge/react-18.2.0-61dafb.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.1.6-3178c6.svg)

## 🎯 Overview

Microsoft Virtual Power Plant is a desktop application that provides modern energy management for Microsoft datacenters. The app focuses on renewable energy optimization, real-time monitoring, and intelligent grid integration across multiple datacenter regions with an intuitive, modern interface.

### ✨ Key Features

- **🔋 Modern Energy Flows**: Animated diagrams showing real-time energy distribution
- **🏢 Microsoft Datacenter Integration**: Monitor and manage power systems across global datacenters
- **🌱 Renewable Energy First**: Prioritize solar, wind, and battery storage over grid dependency
- **📊 Real-Time Analytics**: Live power metrics, efficiency tracking, and predictive insights
- **🌐 Regional Grid Coordination**: Smart load balancing across datacenter networks
- **⚠️ Intelligent Alerts**: Proactive notifications for power anomalies and optimization opportunities
- **💫 Interactive Dashboard**: Modern UI with smooth animations and responsive design
- **📈 Live Data Simulation**: Real-time energy pattern simulation with realistic fluctuations

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Windows 10/11 (primary target platform)

### Installation & Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd virtualpowerplant

# Install dependencies
npm install

# Start development mode
npm run dev

# Build for production
npm run build

# Start the application
npm start
```

## 🏗️ Technology Stack

```
Frontend: React 18.2.0 + TypeScript 5.1.6
UI Framework: Fluent UI v9 (Microsoft Design System)
State Management: Redux Toolkit
Build System: Webpack 5.88.2
Desktop Framework: Electron 25.8.0
Styling: SCSS + Azure Design Tokens
Charts: Recharts
```

## 📁 Project Structure

```
virtualpowerplant/
├── electron/                      # Electron main process
│   ├── main.ts                   # Main process entry
│   └── preload.ts                # Preload script with security
├── src/
│   ├── components/               # React components
│   │   ├── Dashboard/           # Main dashboard components
│   │   │   ├── WorkingDashboard_New.tsx  # Current main dashboard
│   │   │   ├── EnergyFlowDiagram_Tesla.tsx  # Advanced energy flows
│   │   │   ├── PowerMetrics.tsx          # Real-time metrics
│   │   │   └── RealTimeChart_Tesla.tsx   # Interactive charts
│   │   ├── Layout/              # App layout components
│   │   │   ├── Header.tsx       # Top navigation
│   │   │   ├── Sidebar.tsx      # Side navigation
│   │   │   └── Layout.tsx       # Main layout wrapper
│   │   ├── Analytics/           # Analytics dashboard
│   │   ├── Settings/            # Configuration panels
│   │   └── AlertPanel/          # Alert management
│   ├── store/                   # Redux store
│   │   ├── store.ts            # Store configuration
│   │   └── slices/             # Redux slices
│   ├── styles/                  # Global styles
│   │   └── global.scss         # Main stylesheet
│   ├── types/                   # TypeScript definitions
│   │   └── index.ts            # Type exports
│   ├── App.tsx                 # Main app component
│   └── index.tsx               # App entry point
├── dist/                        # Built application
├── package.json                # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
└── webpack.config.js          # Build configuration
```

## 🎨 Advanced Features Implemented

### **Modern Energy Dashboard**
- **Real-Time Data Simulation**: Live data updates every 2 seconds with realistic energy patterns
- **Interactive Cards**: Hover animations with scale transforms and smooth transitions
- **Animated Backgrounds**: Dynamic particle effects and gradient animations
- **Professional Design**: Modern color palette and typography

### **Energy Management Components**
- **Energy Flow Card**: Real-time consumption tracking with animated progress bars
- **Battery Storage Card**: Circular progress indicators with capacity calculations
- **Renewable Energy Card**: Wave animations and energy level indicators
- **Datacenters Card**: Grid patterns with online status tracking

### **Visual Effects & Animations**
- **Particle Animation**: Radial gradient backgrounds that move dynamically
- **Smooth Transitions**: Cubic-bezier easing for professional animations
- **Live Data Display**: All metrics update in real-time with proper formatting
- **Responsive Design**: Grid layout that adapts to different screen sizes

## 🔧 Development Guidelines

### **Security Requirements - CRITICAL**
```typescript
// ✅ REQUIRED: Always use context isolation
contextIsolation: true
nodeIntegration: false
sandbox: true

// ✅ REQUIRED: CSP Headers
"Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline';"

// ❌ FORBIDDEN: Direct Node.js access in renderer
// ❌ FORBIDDEN: eval() or unsafe-eval
// ❌ FORBIDDEN: Remote code execution
```

### **Architecture Principles**
- **Component Isolation**: Each component handles its own state and styling
- **TypeScript First**: Full type safety across all components
- **Performance**: Efficient re-renders with proper React hooks usage
- **Accessibility**: Fluent UI components ensure WCAG compliance
- **Responsive**: Mobile-first design principles

### **Code Standards**
- Use functional components with React hooks
- Implement proper TypeScript interfaces
- Follow Fluent UI design patterns
- Write clean, self-documenting code
- Use meaningful component and variable names

## 📊 Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm run start        # Start the built application

# Utilities
npm run clean        # Clean build artifacts
npm run type-check   # Run TypeScript type checking
npm run lint         # Run ESLint code analysis
```

## 🚀 Key Components

### **WorkingDashboard_New.tsx** (Current Main Dashboard)
- Real-time energy data simulation
- Four main energy cards with live updates
- Animated particle backgrounds
- Tesla-inspired color gradients
- Interactive hover effects

### **EnergyFlowDiagram_Tesla.tsx** (Advanced Feature)
- Particle physics system with 687 lines of code
- Interactive node burst effects
- Curved energy paths with SVG animations
- Multi-layer animations and effects

### **PowerMetrics.tsx** (Metrics Dashboard)
- Real-time datacenter power patterns
- Advanced progress indicators
- Efficiency rings and sparklines
- Interactive trend indicators

## 🔮 Future Enhancements

- **Advanced Analytics**: Predictive power management algorithms
- **Azure Integration**: Connect to real Azure datacenter APIs
- **Multi-Region Support**: Global datacenter coordination
- **Mobile Companion**: React Native companion app
- **AI Optimization**: Machine learning for power efficiency

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏢 Microsoft Integration

This application is designed to integrate with Microsoft's datacenter infrastructure and follows Microsoft's design principles through the use of Fluent UI components and Azure design tokens.

---

**Built with ❤️ for sustainable energy management**
