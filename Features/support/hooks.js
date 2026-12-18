const playwright = require('@playwright/test');
const { POmanager } = require('../../pageobjects/POmanager');
const { Before, After,AfterStep,Status} = require('@cucumber/cucumber') 

Before( async function ()
{
   const browser = await playwright.chromium.launch(
    {
      headless: false
    });

  const context = await browser.newContext(); //one instance of browser
  this.page = await context.newPage();
  this.pomanagerobj = new POmanager(this.page);
});

AfterStep ( async function ({result})
{
    if(result.status === Status.FAILED)
    {
        await this.page.screenshot({ path: 'screenshot3.png'});
    }
});

After(function ()
{
    console.log("I am last to execute");
});