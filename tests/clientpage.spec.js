
/*const {test ,expect} = require('@playwright/test');

test.only('Client page',async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());

    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();

    await page.waitForLoadState('networkidle'); //This is use to get the products name in the list whenever network is in idle state.
   /* await page.locator(".card-body b").first().waitFor();
    const titles =await page.locator(".card-body b").allTextContents(); // to print the all products types on the page 
    console.log(titles);
}
);*/