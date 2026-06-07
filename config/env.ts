import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const env = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  users: {
    standard: process.env.STANDARD_USER || 'standard_user',
    lockedOut: process.env.LOCKED_OUT_USER || 'locked_out_user',
    problem: process.env.PROBLEM_USER || 'problem_user',
    performanceGlitch: process.env.PERFORMANCE_GLITCH_USER || 'performance_glitch_user',
    error: process.env.ERROR_USER || 'error_user',
    visual: process.env.VISUAL_USER || 'visual_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  browser: {
    headless: process.env.HEADLESS !== 'false',
    name: process.env.BROWSER || 'chromium',
  },
  timeouts: {
    action: parseInt(process.env.ACTION_TIMEOUT || '10000', 10),
    navigation: parseInt(process.env.NAVIGATION_TIMEOUT || '30000', 10),
  },
};
