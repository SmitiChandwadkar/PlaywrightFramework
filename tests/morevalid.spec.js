const {test,expect} =require ('@playwright/test');

test.only ("more validation", async ({page})=>

{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
/*await page.goto("https://www.google.com/?zx=1780038894269");
await page.goBack(); //here we going back again to practice page with the help of goback method
await page.goForward(); //this  method is used to go forward */

await expect(page.locator("#displayed-text")).toBeVisible(); //here wr are cheking the textbox is visble or not
await page.locator("#hide-textbox").click(); //here we are clicking on the hide button
await expect(page.locator("#displayed-text")).toBeHidden(); //here wr are again checking for checkbox is hidden or not
page.on('dialog' ,dialog => dialog.accept()); //here page on is the method to listen the events it has two arguments 1 st is event name so here vent name is dialog second is what should do if event dialog is occured so accept is the positive click on OK and  dismiss is the negative click on cancel buttons resp.
await page.locator("#confirmbtn").click();

await page.locator("#mousehover").hover(); // this the method used to handle mousehover 

const framepage = await page.frameLocator("#courses-iframe"); //here we are handling the frames concept so we used framelocator and their ids to switch in the frames 
await framepage.locator("li a[href*='lifetime-access']:visible").click() //here we need to access the content from that frame but css that we are selecting has 2 elements matched found but one is in invisble mode so we command playwright to usee css that is in visble mode 
const textcheck = await framepage.locator(".text h2").textContent(); //her we are checking that we are landed in teh frames and want to extract the text
console.log(textcheck.split(" ")[1]); //here we want to garb the specific text from the sentence that' why we are using split method to trim the whitespaces



}


)