// All of the Node.js APIs are available in the preload process.
// It has the same sandbox as a Chrome extension.

import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // App control
  closeApp: () => ipcRenderer.invoke('app:close'),
  minimizeApp: () => ipcRenderer.invoke('app:minimize'),
  maximizeApp: () => ipcRenderer.invoke('app:maximize'),
  
  // File operations
  exportData: (data: any) => ipcRenderer.invoke('file:export', data),
  importData: () => ipcRenderer.invoke('file:import'),
  
  // System information
  getSystemInfo: () => ipcRenderer.invoke('system:info'),
  
  // Notifications
  showNotification: (title: string, body: string) => 
    ipcRenderer.invoke('notification:show', { title, body }),
  
  // Development
  openDevTools: () => ipcRenderer.invoke('dev:open-tools'),
});

// Expose a subset of Node.js process information
contextBridge.exposeInMainWorld('process', {
  platform: process.platform,
  versions: process.versions,
});

console.log('Preload script loaded successfully');
