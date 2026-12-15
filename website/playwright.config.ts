import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'./tests',use:{baseURL:'http://localhost:4321/engineering-academy/'},webServer:{command:'npm run dev -- --host 127.0.0.1',url:'http://localhost:4321/engineering-academy/',reuseExistingServer:!process.env.CI}});
