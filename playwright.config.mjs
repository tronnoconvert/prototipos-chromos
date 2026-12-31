import {defineConfig} from '@playwright/test';
import {ENDERECO} from './testes/servidor.mjs';

const celular=(width,height)=>({viewport:{width,height},hasTouch:true,isMobile:true});
export default defineConfig({
  testDir:'testes',
  testMatch:'*.spec.mjs',
  testIgnore:'real/**',
  fullyParallel:true,
  workers:4,
  retries:0,
  forbidOnly:!!process.env.CI,
  timeout:30000,
  expect:{timeout:5000},
  reporter:'list',
  use:{baseURL:ENDERECO,trace:'off',locale:'pt-BR',timezoneId:'America/Sao_Paulo',actionTimeout:5000},
  projects:[
    {name:'340',use:celular(340,740)},
    {name:'390',use:celular(390,844)},
    {name:'1440',use:{viewport:{width:1440,height:900}}}
  ],
  webServer:{command:'node testes/servidor.mjs',url:ENDERECO+'/package.json',reuseExistingServer:false}
});
