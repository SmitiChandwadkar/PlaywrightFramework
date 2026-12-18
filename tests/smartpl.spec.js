import {test,expect}from '@playwright/test';

test.only ('Playwright special locators' ,async ({page}) => 
    {
await page.goto("https://rahulshettyacademy.com/angularpractice");
await page.getByLabel("Check me out if you Love IceCreams!").click(); //here we are using amart palywright locator so getBylabel is the locator that locate the conetnt by label tag we are dirctly go to that specific contn on tha page.
await page.getByLabel("Employed").check(); //here we use getbylabel method for radio button employed is the one of the option of radio button then check method is use to check that checkbox or radiobutton is selected or not
await page.getByLabel("Gender").selectOption("Female"); //here we are selecting the gender from dropdown and selectoption method is used only when content is in select tag
//  npx playwright test --ui this command is used to open one UI from playwright to find all your tc and files at one place and you can from there also instead of writing npx playwright test smartpl.spec.js command. 

await page.getByPlaceholder("Password").fill("TEST@123"); //Here we are using this method for locating the password field by it placeholders name and fill method is used to type th password in that textbox
await page.getByRole("button" , {name : 'Submit'}).click();  //here this method is used to slect the differnt fields by its role here the field role is button it simply called the button which name is submit and clcik on that button.
await page.getByText("Success! The Form has been submitted successfully!.").isVisible(); //here after click on submit button the one success message has shown so we are just checking that message is visble or not
await page.getByRole("link" , {name : "Shop"}).click(); //here we are useing link role for clicking on the shop link
await page.locator("app-card").filter({hasText : 'iphone X'}).getByRole("button").click();  //here we using the css locator app-card and then filter that cards by using filter method hastext is used to matching the exact name of th product which we want to add in the card and then getbyrole is used to click on add button.
});

