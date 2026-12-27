import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

export function browserOptions() {
  if (process.env.BROWSER_EXECUTABLE_PATH) return { executablePath: process.env.BROWSER_EXECUTABLE_PATH };
  if (existsSync(chromium.executablePath())) return {};
  if (process.platform === 'win32') {
    // A project-local Playwright installation is useful when the development
    // shell and browser tooling use separate Windows cache directories.
    const local = join(process.cwd(), 'node_modules', 'playwright-core', '.local-browsers');
    if (existsSync(local)) {
      for (const dir of readdirSync(local).filter(name => /^chromium-\d+$/.test(name))) {
        const executable = join(local, dir, 'chrome-win64', 'chrome.exe');
        if (existsSync(executable)) return { executablePath: executable };
      }
    }
    const root = process.env['ProgramFiles(x86)'] ?? 'C:\\Program Files (x86)';
    const edge = join(root, 'Microsoft', 'Edge', 'Application', 'msedge.exe');
    if (existsSync(edge)) return { executablePath: edge };
  }
  return {};
}
