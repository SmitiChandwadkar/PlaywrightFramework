
const{test,expect, request} = require('@playwright/test'); //we used request to word with web api testing with help of require we can use api in our scripts
const {APIutils}= require('../utils/APIutils');
const loginpayload = {"userEmail":"tinarai@gmail.com","userPassword":"Pass@123"}; //here we are storing the login payload info into one varibale here we stored it in jara script object.
const orderpaylod = {orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
const fakepayloadorder = {data:[],message:"No Orders"};
let response;


test.beforeAll(  async()=> // beforeall function is used to run the test before other tests in the file.
{
 //API for skipping login flow
  const apiContext = await request.newContext();  //here wr are creating one API empty context
  const apiutils = new APIutils(apiContext,loginpayload); //here we are creting the object of apiutils class 
  response = await apiutils.createOrder(orderpaylod);
  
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
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", // here we are using instead of order id cause order is not would be hardcoded in real web sites so using star means accept anything here 
     async route=>
      {
         //intercepting response - API response ->browser->render data in the front end //Api will back the response and that response we will send to browser and browser render it to the front end user so this the lifecycle.
        ///intercepting response - API response ->{playwright fake response}->browser->render data in the front end .In this we are proving the fake response to the browser via palywright and that fake respons is render on the front end for enduser
       const response= await page.request.fetch(route.request()) //request is used for requesting the API //fetch is used to fetch the reponse route request cause we send the request URL in the route 
       let body = JSON.stringify(fakepayloadorder); //converting javascript object into json object cause payload they need it is the json object and payload we are sending as fake it is the javascript object standard// cause fulfill method need body 
       route.fulfill(
         {
            response,
            body,
         }
       ) //fulfilling the API call on the browser  it will send response from API call to the browser 
      }
    ); //route is method which is used to route the URL the way we want 

    
      
    await page.locator("button[routerlink*='myorders']").click(); //here we click on the orders button
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"); //cause sometime response is dealy in 2 3 sec so all thing should be messed up that's why we used waitforresponse 
    //await page.locator("tbody").waitFor(); // here we waiting till table is load after clicking on the orders button
    //const rows = await page.locator("tbody tr"); //here from list of the orders we jhave to select the our order id row and click on the view that order button that's why we used for loop here to iterate from the list
    console.log (await page.locator(".mt-4").textContent());
    }

);
