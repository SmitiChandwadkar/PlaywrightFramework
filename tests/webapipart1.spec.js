
const{test,expect, request} = require('@playwright/test'); //we used request to word with web api testing with help of require we can use api in our scripts
const {APIutils}= require('../utils/APIutils');
const loginpayload = {"userEmail":"tinarai@gmail.com","userPassword":"Pass@123"}; //here we are storing the login payload info into one varibale here we stored it in jara script object.
const orderpaylod = {orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

let response;
//let token;
//let orderid; //we are using let cause we dont have any value for initalization 


test.beforeAll(  async()=> // beforeall function is used to run the test before other tests in the file.
{
 //API for skipping login flow
  const apiContext = await request.newContext();  //here wr are creating one API empty context
  const apiutils = new APIutils(apiContext,loginpayload); //here we are creting the object of apiutils class 
  response = await apiutils.createOrder(orderpaylod);
  
  
  
  
  
  
  /*const loginresponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login" ,
    {
    data:loginpayload  //here we are using post method and give login URL as a parameter wes tored login payload in one variable 
    })
    expect(loginresponse.ok()).toBeTruthy(); //here we are getting the login response that is 200 ok means successful api executing 
    const loginResponseJson = await loginresponse.json(); //here we are storing json token generated in one variable 
    token =loginResponseJson.token; //created token ae are storing in token variable 
    console.log(token);*/

    //API for skipping place order flow 

 /*  const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", //here we taking the create order URL in the post method
        {
           data:orderpaylod, //then order payload we stored in data variable and also we need to give the authorization token here 
           headers: {
                      'Authorization' : token, //here we are storing the token in token varible so we passing that token as authorization token
                      'Content-Type' : 'application/json' //also passing contenyt type that we get from the network tab 
           },
        }
    );
    const orderResponseJson = await orderResponse.json();  //here we are json object to stored the create order API response 
    console.log(orderResponseJson); //we are prininting the json in the terminal 
    orderid = orderResponseJson.orders[0]; //here we are storing our crete id response in order varible 
     */

  } 
);

test.only('Client page',async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.addInitScript(value => // execute javasacript expression Intalization script value is the arugument in function 
 { window.localStorage.setItem('token', value); //here we open the browser window opening local storage and setting the item.
    }, response.token ); //here we sending token as the 2 argument //Addinitscript function have one argument and parameter her value is rgument and token is the parameter it takes parameter and inject into the function
                //The value we got from the response of the login 
                
    
    const products =page.locator(".card-body");
    const email = "tinarai@gmail.com";
    const productName = 'ZARA COAT 3';
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    
  /*  await page.locator(".card-body b").first().waitFor();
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
    console.log(orderid); */
     
    await page.locator("button[routerlink*='myorders']").click(); //here we click on the orders button
    
    await page.locator("tbody").waitFor(); // here we waiting till table is load after clicking on the orders button
    const rows = await page.locator("tbody tr"); //here from list of the orders we jhave to select the our order id row and click on the view that order button that's why we used for loop here to iterate from the list
    for(let i=0;i<await rows.count(); i++)//we declare i which is less that rows.count 
    {
      const roworderid= await rows.nth(i).locator("th").textContent(); //here wr are extracting our order id from the orders list and checking that order id that we are fetched is matchiomg to our created order id 
      if(response.orderid.includes(roworderid))
      {
           await rows.nth(i).locator("button").first().click(); //here we click on the view button and we are using button locator cause button is specific for that particular rows.
           break;
        }
    }

      const orderiddetails =  await page.locator(".col-text").textContent(); // here after clicking on the view button we checking that same order id is present on the information 
      await expect(response.orderid.includes(orderiddetails)).toBeTruthy(); //here we are matching the order id on the page with the created order id and toBeTruthy method is used if order is matched returm true otherwise return fail
      //await page.pause();
    }

);