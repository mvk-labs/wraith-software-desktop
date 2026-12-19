const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pickerApi', {
  onDevices: (handler) => {
    ipcRenderer.on('picker:devices', (_event, payload) => handler(payload));
  },
  ready: () => ipcRenderer.send('picker:ready'),
  selectDevice: (deviceId) => ipcRenderer.send('picker:select', deviceId),
  cancel: () => ipcRenderer.send('picker:cancel'),
});
