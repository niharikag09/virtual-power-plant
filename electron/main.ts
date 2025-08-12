import { app, BrowserWindow, Menu, shell } from 'electron';
import * as path from 'path';

class VirtualPowerPlantApp {
  private mainWindow: BrowserWindow | null = null;

  constructor() {
    this.initializeApp();
  }

  private initializeApp(): void {
    // Handle app ready event
    app.whenReady().then(() => {
      this.createMainWindow();
      this.setupApplicationMenu();

      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createMainWindow();
        }
      });
    });

    // Handle app window closed
    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });

    // Security: Prevent new window creation
    app.on('web-contents-created', (_, contents) => {
      contents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: 'deny' };
      });
    });
  }

  private createMainWindow(): void {
    this.mainWindow = new BrowserWindow({
      width: 1400,
      height: 900,
      minWidth: 1200,
      minHeight: 800,
      title: 'Microsoft Virtual Power Plant',
      icon: path.join(__dirname, '../assets/icon.png'),
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, 'preload.js'),
      },
      titleBarStyle: 'default',
      show: false, // Don't show until ready
    });

    // Load the renderer
    const isDev = process.env.NODE_ENV === 'development';
    const htmlPath = path.join(__dirname, '..', 'dist', 'index.html');
    
    console.log('Loading HTML from:', htmlPath);
    this.mainWindow.loadFile(htmlPath);
    
    if (isDev) {
      this.mainWindow.webContents.openDevTools();
    }

    // Show window when ready
    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow?.show();
      
      if (isDev) {
        this.mainWindow?.webContents.openDevTools();
      }
    });

    // Handle window closed
    this.mainWindow.on('closed', () => {
      this.mainWindow = null;
    });
  }

  private setupApplicationMenu(): void {
    const template: Electron.MenuItemConstructorOptions[] = [
      {
        label: 'File',
        submenu: [
          {
            label: 'Export Data',
            accelerator: 'CmdOrCtrl+E',
            click: () => {
              // TODO: Implement data export
              console.log('Export data functionality');
            },
          },
          { type: 'separator' },
          {
            label: 'Exit',
            accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
            click: () => {
              app.quit();
            },
          },
        ],
      },
      {
        label: 'View',
        submenu: [
          { role: 'reload' },
          { role: 'forceReload' },
          { role: 'toggleDevTools' },
          { type: 'separator' },
          { role: 'resetZoom' },
          { role: 'zoomIn' },
          { role: 'zoomOut' },
          { type: 'separator' },
          { role: 'togglefullscreen' },
        ],
      },
      {
        label: 'Datacenters',
        submenu: [
          {
            label: 'Refresh All',
            accelerator: 'CmdOrCtrl+R',
            click: () => {
              // TODO: Implement refresh functionality
              console.log('Refresh all datacenters');
            },
          },
          {
            label: 'Emergency Mode',
            accelerator: 'CmdOrCtrl+Shift+E',
            click: () => {
              // TODO: Implement emergency mode
              console.log('Activate emergency mode');
            },
          },
        ],
      },
      {
        label: 'Help',
        submenu: [
          {
            label: 'About Microsoft Virtual Power Plant',
            click: () => {
              // TODO: Show about dialog
              console.log('Show about dialog');
            },
          },
        ],
      },
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
  }
}

// Initialize the application
new VirtualPowerPlantApp();
