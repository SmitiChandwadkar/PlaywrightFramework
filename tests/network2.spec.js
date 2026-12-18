
const { test, expect, request } = require('@playwright/test');


test.only('Security test intercept', async ({ page }) => {
    //login to reach orders 
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());

    await page.locator("#userEmail").fill("tinarai@gmail.com");
    await page.locator("#userPassword").fill("Pass@123");
    await page.locator("#login").click();

    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.locator("button[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", //so we are telling here whenever you encounter any get call so  dont pass this URL instead of pass this URL that is in continue method 
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a2af44217ee3e78bad30a38' })) //here continue method is used cause we are inteceptiong the rquest body here so in the curly braces we need to give fake request body 
    await page.locator("button:has-text('View')").first().click();
    // await page.pause();



}
);