const {test , expect} = require('@playwright/test');

//Broswer is the global fixture 
//To specifically know as it is the playwright fixture we wrote is in curly braces


test('Browser context playwright test',async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userName = page.locator('#username');
const signIn = page.locator("#signInBtn");
const cardTitles =page.locator(".card-body a");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title()); //This use to print the title f the page
//await page.locator('#username').fill("smitichandwadkar");// Here type and fill are used to enter the input in the textbox but ype is not using cause it is deprected in latest version
await userName.fill("rahulshettyacademy"); //This the aleternative way to call seceltor 
await page.locator("[type='password']").fill("incorrectPassword"); 
//await page.locator("#signInBtn").click();
await signIn.click();
//TextContent method is user to extract the text from the error message 

await expect(page.locator("[style*='block']")).toContainText('Incorrect');
await userName.fill("");
await userName.fill("rahulshettyacademy");
await page.locator("[type='password']").fill("Learning@830$3mK2");
await signIn.click();
await expect(page).toHaveURL(/angularpractice\/shop/);

//console.log(await cardTitles.first().textContent()); //first is used to extract the 1 element name for second ele we can use last kaeyword.
//console.log(await cardTitles.nth(1).textContent());
const allTitles =await cardTitles.allTextContents();
console.log(allTitles);
});

//Page is second global fixture 
//if we want to launch the browser without any plugins,cookies and proxy then we 
// can use the page fixture.

/*test ('Page test' , async ({page})=>
{
    await page.goto("https://www.google.com/");
    //get title -asseration 

    console.log(await page.title());
    await expect(page).toHaveTitle("Google"); //Here we are checking that title of the page is matching to the google title.
}

);*/

