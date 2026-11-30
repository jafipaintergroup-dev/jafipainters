import {spawn} from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const nextBin = path.join(rootDir, 'node_modules', 'next', 'dist', 'bin', 'next');
const lockPath = path.join(rootDir, '.next', 'dev', 'lock');

const rawArgs = process.argv.slice(2);
let port = process.env.PORT || '3000';

for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i];
  if (arg.startsWith('--port=')) {
    port = arg.split('=')[1] || port;
  } else if ((arg === '--port' || arg === '-p') && rawArgs[i + 1]) {
    port = rawArgs[i + 1];
    i++;
  }
}

function isPortOpen(portNum) {
  return new Promise((resolve) => {
    const socket = net.createConnection({host: '127.0.0.1', port: Number(portNum)});
    socket.setTimeout(500);
    socket.on('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.on('error', () => resolve(false));
    socket.on('timeout', () => {
      socket.destroy();
      resolve(false);
    });
  });
}

async function start() {
  const portBusy = await isPortOpen(port);
  if (!portBusy && fs.existsSync(lockPath)) {
    try {
      fs.unlinkSync(lockPath);
    } catch {
      // Ignore if already removed
    }
  }

  const child = spawn(
    process.execPath,
    [nextBin, 'dev', '-p', String(port), '-H', '0.0.0.0'],
    {
      cwd: rootDir,
      stdio: 'inherit',
      env: process.env,
    }
  );

  const forwardSignal = (signal) => {
    if (!child.killed) {
      child.kill(signal);
    }
  };

  process.on('SIGINT', () => forwardSignal('SIGINT'));
  process.on('SIGTERM', () => forwardSignal('SIGTERM'));

  child.on('exit', (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal);
    } else {
      process.exit(code ?? 0);
    }
  });
}

start();
