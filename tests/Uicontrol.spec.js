/* const {test , expect} = require('@playwright/test');


test ('UI controls', async ({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title()); 
    await page.locator('#username').fill("smitichandwadkar");
    await page.locator("[type='password']").fill("Learning@830$3mK2");   
    await page.locator("#signInBtn").click();
   const dropdown = page.locator("select.form-control"); 
   const documentlink = page.locator("[href*= 'documents-request']"); //for blinking text
   await dropdown.selectOption("consult"); //selectoption is the method to choose one option from dropdown 
   await page.locator(".radiotextsty").last().click();
   await page.locator("#okayBtn").click();
   console.log(await page.locator(".radiotextsty").last().isChecked());
   await expect(page.locator(".radiotextsty").last()).toBeChecked();//mostly used
   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeChecked();
   await page.locator("#terms").uncheck();
   expect(await page.locator("#terms").isChecked()).toBeFalsy();

   await expect (documentlink).toHaveAttribute("class" ,"blinkingText");

   //await page.pause();

}
);

test.only ('child window' , async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');

     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const documentlink = page.locator("[href*= 'documents-request']");


     const [newPage] = await Promise.all(
     [
     context.waitForEvent('page'), //listen to if any new page is opened in the bg 
     documentlink.click(),
     ])

    const text = await newPage.locator(".red").textContent();
    const arrayText =text.split("@");
    const domain = arrayText[1].split(" ")[0] //here we are spliting the whitespace of "rahulshettyacademy.com with below template to receive response " this sentence.
    console.log(domain);
    await page.locator ("#username").fill(domain); //here we are switching back to the
    //  parent page that's why we used page .locator and we are extarcting the teaxt from child window and pass that text as username in parent window. 
     console.log(await page.locator("#username").inputValue()); //here inputValue this method return the text later also 
    await page.pause();
}

)*/