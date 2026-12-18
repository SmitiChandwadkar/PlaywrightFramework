const { test, expect } = require('@playwright/test');
const { POmanager } = require('../pageobjects/POmanager'); //here two dots means outside the folder 
const testdata = JSON.parse(JSON.stringify(require("../utils/placeorder.json"))); //here we are importing the external json file where we stored our testdata that's why we used json parse method to convert the json file into java object and then we used strify method cause for converting the json file to javascript object need to convert into string 

for (const data of testdata)  //here we used for loop cause we want to run this testcase for differnt testdata so we need to itrate through the file 
{

test.only(`Client page for ${data.productName}`, async ({ browser }) => {  //here we also changed the name of the testcase dynamically cause we need to understand for which prdouct these tcs were executed here we using the tilt expression to evulate the expression otherwise it will conside as normal string

  const context = await browser.newContext(); //one instance of browser
  const page = await context.newPage();

  const pomanagerobj = new POmanager(page);
  //   const loginObj = new Loginpage(page); //this the object of login page class 

  const loginObj = pomanagerobj.getLoginPage(); //here we calling the login page method with new pomanager object
  await loginObj.goTo(); //here we calling the goto method with class object 
  //await loginObj.validlogin(testdata.username, testdata.password);
    await loginObj.validlogin(data.username,data.password);

  // const dashboardobj = new dashboard(page);
  const dashboardobj = pomanagerobj.gotoDashboard();
  await dashboardobj.searchProduct(data.productName);
  await dashboardobj.navigateToCart();

  const cartobj = pomanagerobj.addtocart();
  await cartobj.verifyproductdisplay(data.productName);
  await cartobj.Checkout();


  const orderobj = pomanagerobj.getorderhistorypage();
  await orderobj.Orderhistory( "ind","India");
  //await orderobj.Verifyemail(data.username);
  const orderid = await orderobj.submitandgetorderid();
  console.log(orderid);

  
  await dashboardobj.navigatetoorder();
  const reviewobj = pomanagerobj.getorderreviewpage();
  await reviewobj.searchorderandselect(orderid);
  expect(orderid.includes(await reviewobj.getorderid())).toBeTruthy();


  
 /*await page.locator("[placeholder*=Country]").pressSequentially("ind"); //here we used this method cause we want to select country while typing one by one cause that drop down is not initating when you enter direct text it suggesting when your enter one by one
  const dropdown = page.locator(".ta-results"); //here we are getting the dropdown option 
  // await dropdown.waitFor();
  await dropdown.waitFor({ state: "visible" });

  const optionsCount = await dropdown.locator("button").count(); //here wr are counting the options present in the dropdown
  for (let i = 0; i < optionsCount; ++i) //here we are using for loop cause we want choose the 3 option from th dropdown
  {
    const text = await dropdown.locator("button").nth(i).textContent();//here nth(i) is used for array index n[0]meeans return first element n[1] means second element
    if (text === " India")//we are using if condidtion for matching the text that we want to select from dropdown.
    {
      await dropdown.locator("button").nth(i).click();
      break;
    }

  }

  await expect(page.locator(".mt-5 [type='text']").first()).toHaveText(data.username); //here we are checking that email we want to put in shipping address field is same as written above the fields
  await page.locator(".action__submit").click();//we are clicking on the place order button
  await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. "); //here we are matching the text from place order screen 
  const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent(); //here we are feteching the order id from the page and prininting it on the termnial.
  console.log(orderid);*/


 // await page.locator("button[routerlink*='myorders']").click(); //here we click on the orders button

 /* await page.locator("tbody").waitFor(); // here we waiting till table is load after clicking on the orders button
  const rows = await page.locator("tbody tr"); //here from list of the orders we jhave to select the our order id row and click on the view that order button that's why we used for loop here to iterate from the list
  for (let i = 0; i < await rows.count(); i++)//we declare i which is less that rows.count 
  {
    const roworderid = await rows.nth(i).locator("th").textContent(); //here wr are extracting our order id from the orders list and checking that order id that we are fetched is matchiomg to our created order id 
    if (orderid.includes(roworderid)) {
      await rows.nth(i).locator("button").first().click(); //here we click on the view button and we are using button locator cause button is specific for that particular rows.
      break;
    }
  }

  const orderiddetails = await page.locator(".col-text").textContent(); // here after clicking on the view button we checking that same order id is present on the information 
  await expect(orderid.includes(orderiddetails)).toBeTruthy(); //here we are matching the order id on the page with the created order id and toBeTruthy method is used if order is matched returm true otherwise return fail
  */
}); 

}
