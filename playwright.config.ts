import {defineConfig,devices} from '@playwright/test'
export default defineConfig({
 testDir:'./tests', testMatch:'**/*.spec.ts', timeout:60000, expect:{timeout:10000},
 fullyParallel:true, workers:2, retries:0,
 reporter:[['list'],['html',{open:'never'}]],
 use:{reducedMotion:'reduce',baseURL:'http://127.0.0.1:4173',trace:'retain-on-failure',screenshot:'only-on-failure'},
 webServer:{command:'npm run preview -- --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:!process.env.CI,timeout:60000},
 projects:[
  {name:'chromium',use:{...devices['Desktop Chrome']}},
  {name:'webkit',use:{...devices['Desktop Safari']}}
 ]
})
