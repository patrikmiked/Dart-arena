const {defineConfig,devices}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',testMatch:'live.spec.cjs',reporter:[['list'],['html',{open:'never'}]],projects:[
{name:'Chrome desktop',use:{...devices['Desktop Chrome']}},
{name:'Firefox desktop',use:{...devices['Desktop Firefox']}},
{name:'WebKit desktop',use:{...devices['Desktop Safari']}},
{name:'Android emulation',use:{...devices['Pixel 7']}},
{name:'iPhone emulation',use:{...devices['iPhone 13']}}
]});