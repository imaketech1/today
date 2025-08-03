import { app, BrowserWindow } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
  const win = new BrowserWindow({
    width: 550,
    height: 360,
    resizable: false,
    roundedCorners: true,
    frame: true,
    transparent: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  win.loadURL(
    process.env.VITE_DEV_SERVER_URL ||
      `file://${path.join(__dirname, '../dist/index.html')}`
  );
}

app.whenReady().then(createWindow);
