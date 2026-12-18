/*login UI -> .json Here what we are doing we are storing the 
session of the of the particular step e.g login we 
 store the login session in one json and if we want to run another 4 5 
testcase using login so we can use that session directly.*/
const {test ,expect} = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=> //we are using this method cause we want to run this code before all testcases
{
    const context = await browser.newContext(); //creating new instance 
    const page = await context.newPage(); //creating new page 
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());

    await page.locator("#userEmail").fill("tinarai@gmail.com");
    await page.locator("#userPassword").fill("Pass@123");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle'); //This is use to get the products name in the list whenever network is in idle state.
    await context.storageState({path: 'state.json'}) //this storagestate method is used to storing the all logs,cookies and storge api calls and we are storing that seeion info in one json file.
    webContext = await browser.newContext({storageState : 'state.json'}); //in this context we are actully providing storage state information 
     
}

)
test('Client page',async ({browser})=>
{
   // const context = await browser.newContext(); //one instance of browser
    //const page = await context.newPage();
    const email = "tinarai@gmail.com";
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const products =page.locator(".card-body");
   

  //  await page.locator(".card-body b").first().waitFor();
    const titles =await page.locator(".card-body b").allTextContents(); // to print the all products types on the page 
    console.log(titles);

    const count = await products.count(); //here we use count method cause we are getting here count of the products 
    for(let i=0;i<count;++i)  //here we used for loop to get products name one by one
    {
       if(await products.nth(i).locator("b").textContent() === productName ) // here we use if condition to itrate through the page and find the product that we want to add in the cart so we are checking with tag b so tag b is the css for products name then we get text from textContent method and matching with our defined product name 
        {
            //add to cart 
            await products.nth(i).locator("text= Add To Cart").click();//added a product in teh cart 
            break;
        }
    }
 
 // await page.pause();
 await page.locator("[routerlink*=cart]").click();
 await page.locator("div li").first().waitFor(); //here we are using this cause we have to until the item which are added in the cart shiould take time to load so this will help to wait until until item get loaded.Alos one another reason we are using cause isvisble method is not automatically wait 
 const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();//YThis is not css.This will find given text in only H3 tag that's why we used H3 tag this is basically know as sudo class isvisble is the method for chceking your item which is added in the cart is same as you want
 expect(bool).toBeTruthy(); // above we declare as bool cause isvisble method return result in boolean value for returning true we used truthy.
 await page.locator("text=checkout").click(); //here we write this to clcik on the checkout option.
 await page.locator("[placeholder*=Country]").pressSequentially("ind"); //here we used this method cause we want to select country while typing one by one cause that drop down is not initating when you enter direct text it suggesting when your enter one by one
 const dropdown =page.locator(".ta-results"); //here we are getting the dropdown option 
 await dropdown.waitFor();
 const optionsCount =await dropdown.locator("button").count(); //here wr are counting the options present in the dropdown
 for (let i= 0; i<optionsCount;++i) //here we are using for loop cause we want choose the 3 option from th dropdown
 {
    const text = await dropdown.locator("button").nth(i).textContent();//here nth(i) is used for array index n[0]meeans return first element n[1] means second element
    if(text === " India")//we are using if condidtion for matching the text that we want to select from dropdown.
    {
        await dropdown.locator("button").nth(i).click();
        break;
    }

 }
   //await page.pause();
    expect(page.locator(".mt-5 [type='text']").first()).toHaveText(email); //here we are checking that email we want to put in shipping address field is same as written above the fields
    await page.locator(".action__submit").click();//we are clicking on the place order button
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. "); //here we are matching the text from place order screen 
    const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent(); //here we are feteching the order id from the page and prininting it on the termnial.
    console.log(orderid);
     
    await page.locator("button[routerlink*='myorders']").click(); //here we click on the orders button
    
    await page.locator("tbody").waitFor(); // here we waiting till table is load after clicking on the orders button
    const rows = await page.locator("tbody tr"); //here from list of the orders we jhave to select the our order id row and click on the view that order button that's why we used for loop here to iterate from the list
    for(let i=0;i<await rows.count(); i++)//we declare i which is less that rows.count 
    {
      const roworderid= await rows.nth(i).locator("th").textContent(); //here wr are extracting our order id from the orders list and checking that order id that we are fetched is matchiomg to our created order id 
      if(orderid.includes(roworderid))
      {
           await rows.nth(i).locator("button").first().click(); //here we click on the view button and we are using button locator cause button is specific for that particular rows.
           break;
        }
    }

      const orderiddetails =  await page.locator(".col-text").textContent(); // here after clicking on the view button we checking that same order id is present on the information 
      await expect(orderid.includes(orderiddetails)).toBeTruthy(); //here we are matching the order id on the page with the created order id and toBeTruthy method is used if order is matched returm true otherwise return fail
}
); 
test('testcase2' ,async()=>
{
    const email = "tinarai@gmail.com";
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const products =page.locator(".card-body");
   

  //  await page.locator(".card-body b").first().waitFor();
    const titles =await page.locator(".card-body b").allTextContents(); // to print the all products types on the page 
    console.log(titles);
}

)
