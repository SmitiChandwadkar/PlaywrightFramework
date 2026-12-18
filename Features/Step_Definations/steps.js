const { When, Then,Given } = require('@cucumber/cucumber') 
const { POmanager } = require('../../pageobjects/POmanager');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');

Given('a login to Ecommerce application with {string} and {string}', {timeout : 100*1000} , async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  /*const browser = await playwright.chromium.launch(
    {
      headless: false
    }
  );
  const context = await browser.newContext(); //one instance of browser
  const page = await context.newPage();
  this.pomanagerobj = new POmanager(page);*/
  //   const loginObj = new Loginpage(page); //this the object of login page class 

 const products = this.page.locator(".card-body");
  
 
 const loginObj = this.pomanagerobj.getLoginPage(); //here we calling the login page method with new pomanager object
  await loginObj.goTo(); //here we calling the goto method with class object 
  //await loginObj.validlogin(testdata.username, testdata.password);
    await loginObj.validlogin(username,password);
});

When('Add {string} to Cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  this.dashboardobj = this.pomanagerobj.gotoDashboard();
  await this.dashboardobj.searchProduct(productName);
  await this.dashboardobj.navigateToCart();

});

Then('Verify {string} is displayed in the Cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  const cartobj = this.pomanagerobj.addtocart();
  await cartobj.verifyproductdisplay(productName);
  await cartobj.Checkout();
});

When('Enter valid details and Place the Order', async function () {
  // Write code here that turns the phrase above into concrete actions
  const orderobj = this.pomanagerobj.getorderhistorypage();
  await orderobj.Orderhistory( "ind","India");
 
  this.orderid = await orderobj.submitandgetorderid();
  console.log(this.orderid);
});

Then('Verify order in present in the OrderHistory', async function () {
  // Write code here that turns the phrase above into concrete actions
   await this.dashboardobj.navigatetoorder();
  const reviewobj = this.pomanagerobj.getorderreviewpage();
  await reviewobj.searchorderandselect(this.orderid);
  expect(this.orderid.includes(await reviewobj.getorderid())).toBeTruthy();
}); 



Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
 const userName = this.page.locator('#username');
const signIn = this.page.locator("#signInBtn");
await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await this.page.title()); //This use to print the title f the page
//await page.locator('#username').fill("smitichandwadkar");// Here type and fill are used to enter the input in the textbox but ype is not using cause it is deprected in latest version
await userName.fill(username); //This the aleternative way to call seceltor 
await this.page.locator("[type='password']").fill(password); 
//await page.locator("#signInBtn").click();
await signIn.click();
});



Then ('Verify Error message is displayed' , async function () {
console.log(await this.page.locator("[style*='block']").textContent());
//TextContent method is user to extract the text from the error message 

await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');


});