const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let nextServer;

const isDev = process.env.NODE_ENV === 'development';
const PORT = 3099;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    icon: path.join(__dirname, '../build/icon.png'),
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 15, y: 15 },
    backgroundColor: '#f0f7ff',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    show: false,
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Open external links in browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  const url = `http://localhost:${PORT}`;
  mainWindow.loadURL(url);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function startNextServer() {
  return new Promise((resolve, reject) => {
    if (isDev) {
      // In dev, use next dev
      nextServer = spawn('npx', ['next', 'dev', '-p', String(PORT)], {
        cwd: path.join(__dirname, '..'),
        shell: true,
        env: { ...process.env, PORT: String(PORT) },
      });
    } else {
      // In production, use the standalone server
      const standaloneDir = path.join(__dirname, '..', '.next', 'standalone');
      nextServer = spawn('node', ['server.js'], {
        cwd: standaloneDir,
        shell: true,
        env: {
          ...process.env,
          PORT: String(PORT),
          HOSTNAME: 'localhost',
        },
      });
    }

    nextServer.stdout.on('data', (data) => {
      const output = data.toString();
      console.log('[Next.js]', output);
      if (output.includes('Ready') || output.includes('started') || output.includes(`${PORT}`)) {
        resolve();
      }
    });

    nextServer.stderr.on('data', (data) => {
      console.error('[Next.js Error]', data.toString());
    });

    nextServer.on('error', reject);

    // Fallback resolve after timeout
    setTimeout(resolve, 5000);
  });
}

app.on('ready', async () => {
  try {
    await startNextServer();
  } catch (e) {
    console.error('Failed to start Next.js server:', e);
  }
  createWindow();
});

app.on('window-all-closed', () => {
  if (nextServer) {
    nextServer.kill();
  }
  app.quit();
});

app.on('before-quit', () => {
  if (nextServer) {
    nextServer.kill();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});
