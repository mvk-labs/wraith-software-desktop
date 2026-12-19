const { contextBridge, ipcRenderer } = require('electron');

if (window.location && window.location.origin === 'https://wraith.software') {
  contextBridge.exposeInMainWorld('wraithProfileStore', {
    loadSync: () => ipcRenderer.sendSync('profile-names:load'),
    save: (data) => ipcRenderer.send('profile-names:save', data),
  });
}
