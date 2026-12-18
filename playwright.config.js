// @ts-check
import { defineConfig, devices } from '@playwright/test';

const config =({
  testDir :'./tests',
  timeout : 40*1000,
  workers: 1,
  retries: 1,
  expect : {
    timeout : 40 *1000
  },
  reporter : 'html',

  /*projects : [ //here we are creating the custom configuration for testcase if I want to run the tc in both chrome and safari browser in one we ant headless and other want headed so we cant custom that configuration by using project array 
{
  name : 'safari'
  use:{
    browserName : 'webkit',
    headless : false,
   // screenshot : 'on' //taking screenshot 
    trace : 'on'  //for tracing the logs of the script for all scripts
   //trace : 'retain-on-failure',

},
name : 'Chrome'
  use:{
    browserName : 'chrominum ',
    headless : false,
   // screenshot : 'on' //taking screenshot 
    trace : 'on'  //for tracing the logs of the script for all scripts
   //trace : 'retain-on-failure', //retain on faliure ,eans it give trace file only when your TC is failed 
//viewport :{width 720,height:720} //this is used to pen your browser in given height and width 
 ...devices['iPhone 11'], //this is used to if you want ot check the website in any device like iphone android ipad 
   ignoreHttpsErrors:true //SSL ceritificate 
   permission: ['geolocations'] //these will help allow your location it automatically allow your location
   video : 'retain on failure ' //this will take video if testcase will fail
   }

  ] */

  use:{
    browserName : 'chromium',
    headless : false,
   // screenshot : 'on' //taking screenshot 
    trace : 'on' , //for tracing the logs of the script for all scripts
   //trace : 'retain-on-failure',
   // ...devices['Moto G4']

  

  },
});

module.exports =config