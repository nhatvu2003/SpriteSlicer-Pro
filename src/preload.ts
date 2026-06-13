import { contextBridge, ipcRenderer } from 'electron';

interface Sprite {
  name: string;
  data: string;
}

interface ElectronAPI {
  minimize: () => void;
  maximize: () => void;
  close: () => void;
  saveSprites: (sprites: Sprite[]) => Promise<boolean>;
}

try {
  contextBridge.exposeInMainWorld('electronAPI', {
    minimize: (): void => {
      ipcRenderer.send('window-minimize');
    },
    maximize: (): void => {
      ipcRenderer.send('window-maximize');
    },
    close: (): void => {
      ipcRenderer.send('window-close');
    },
    saveSprites: (sprites: Sprite[]): Promise<boolean> => {
      return ipcRenderer.invoke('save-sprites', sprites);
    },
  } as ElectronAPI);
} catch (error) {
  console.error('Failed to expose electronAPI:', error);
}