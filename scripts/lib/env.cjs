/**
 * Cross-platform runtime helper for Windows, macOS (Apple Silicon / Intel), and Linux.
 * Automatically resolves system Chrome/Chromium binary & optimal Remotion render concurrency.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');

function detectBrowserExecutable() {
  if (process.env.CHROME_EXECUTABLE && fs.existsSync(process.env.CHROME_EXECUTABLE)) {
    return process.env.CHROME_EXECUTABLE;
  }

  const platform = process.platform;
  const candidates = [];

  if (platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || '';
    candidates.push(
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      path.join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
    );
  } else if (platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      path.join(
        os.homedir(),
        'Applications',
        'Google Chrome.app',
        'Contents',
        'MacOS',
        'Google Chrome'
      )
    );
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser'
    );
  }

  for (const p of candidates) {
    if (p && fs.existsSync(p)) {
      return p;
    }
  }
  return undefined; // Fall back to Remotion auto-managed Chrome Headless Shell
}

function getOptimalConcurrency() {
  const cpus = os.cpus()?.length || 4;
  if (process.platform === 'darwin' && process.arch === 'arm64') {
    return Math.min(6, Math.max(3, cpus - 2));
  }
  return Math.min(4, Math.max(2, Math.floor(cpus / 2)));
}

module.exports = {
  detectBrowserExecutable,
  getOptimalConcurrency,
};
