'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('myraa', {
  isDesktop: true,
  platform: process.platform,
  version: process.versions.electron,
  getScreenSources: () => ipcRenderer.invoke('MYRAA_GET_SCREEN_SOURCES')
});
