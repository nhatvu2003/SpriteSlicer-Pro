import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import path from 'node:path';
import fs from 'node:fs';
import started from 'electron-squirrel-startup';

// Constants
const IS_DEV = process.env.NODE_ENV === 'development';
const WINDOW_WIDTH = 1000;
const WINDOW_HEIGHT = 700;

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

// Error handling
process.on('uncaughtException', (error) => {
  console.error('Uncaught exception:', error);
});

const createWindow = (): void => {
  try {
    // Create the browser window.
    const mainWindow = new BrowserWindow({
      width: WINDOW_WIDTH,
      height: WINDOW_HEIGHT,
      frame: false, // Remove default title bar
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        nodeIntegration: false,
        contextIsolation: true,
      },
    });
    mainWindow.setMenuBarVisibility(false);

    // Load the application
    if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
      mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
    } else {
      mainWindow.loadFile(
        path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
      );
    }

    // Open DevTools only in development
    if (IS_DEV) {
      mainWindow.webContents.openDevTools();
    }
  } catch (error) {
    console.error('Failed to create window:', error);
  }
};

// IPC Handlers - Custom Titlebar
ipcMain.on('window-minimize', () => {
  try {
    BrowserWindow.getFocusedWindow()?.minimize();
  } catch (error) {
    console.error('Error minimizing window:', error);
  }
});

ipcMain.on('window-maximize', () => {
  try {
    const win = BrowserWindow.getFocusedWindow();
    if (win?.isMaximized()) {
      win.unmaximize();
    } else {
      win?.maximize();
    }
  } catch (error) {
    console.error('Error maximizing window:', error);
  }
});

ipcMain.on('window-close', () => {
  try {
    BrowserWindow.getFocusedWindow()?.close();
  } catch (error) {
    console.error('Error closing window:', error);
  }
});

// IPC Handlers - Save Sprites
ipcMain.handle('save-sprites', async (event, sprites: Array<{ name: string; data: string }>) => {
  try {
    // Validate sprites array
    if (!Array.isArray(sprites) || sprites.length === 0) {
      console.error('Invalid sprites data');
      return false;
    }

    const { filePaths } = await dialog.showOpenDialog({
      properties: ['openDirectory'],
      title: 'Select folder to save sprites',
    });

    if (filePaths.length === 0) {
      return false;
    }

    const outputDir = filePaths[0];
    let savedCount = 0;

    for (const sprite of sprites) {
      try {
        // Validate sprite data
        if (!sprite.name || !sprite.data) {
          console.warn('Skipping invalid sprite');
          continue;
        }

        // Extract base64 data
        const matches = sprite.data.match(/^data:image\/\w+;base64,(.+)$/);
        if (!matches || !matches[1]) {
          console.warn(`Invalid data format for ${sprite.name}`);
          continue;
        }

        const buffer = Buffer.from(matches[1], 'base64');
        const filePath = path.join(outputDir, sprite.name);
        
        fs.writeFileSync(filePath, buffer);
        savedCount++;
      } catch (error) {
        console.error(`Error saving sprite ${sprite.name}:`, error);
      }
    }

    console.log(`Successfully saved ${savedCount} sprites`);
    return savedCount === sprites.length;
  } catch (error) {
    console.error('Error in save-sprites handler:', error);
    return false;
  }
});

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', createWindow);

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
