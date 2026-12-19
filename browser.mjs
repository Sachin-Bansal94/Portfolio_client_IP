import { chromium } from "playwright";
import { existsSync } from "node:fs";
const cached =
  process.env.LOCALAPPDATA +
  "/ms-playwright/chromium-1248/chrome-win64/chrome.exe";
export const executablePath = existsSync(chromium.executablePath())
  ? chromium.executablePath()
  : existsSync(cached)
    ? cached
    : undefined;
export const launch = () => chromium.launch({ executablePath });
