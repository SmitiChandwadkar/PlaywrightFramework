class APIutils
{
   
   //creating constructor 

   constructor(apiContext,loginpayload) //we are using login payload in the constructor cause we have to first login in the web app
   {
    this.apiContext =apiContext; //here we are using this keyword it will give the access of the constructor to whole class means we are creting the instance of the constructor .
    this.loginpayload =loginpayload;   
   }
   
    async getToken()
    {
        const loginresponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login" ,
            {
            data:this.loginpayload  //here we are using post method and give login URL as a parameter wes tored login payload in one variable 
            })
          //  expect(loginresponse.ok()).toBeTruthy(); //here we are getting the login response that is 200 ok means successful api executing 
            const loginResponseJson = await loginresponse.json(); //here we are storing json token generated in one variable 
            const token =loginResponseJson.token; //created token ae are storing in token variable 
            console.log(token);
            return token;
    }

    async createOrder(orderpaylod)
    {
        const response = {};  //here we are creating the javascript objcet 
        response.token = await this.getToken(); // In this step we are feeding this response object with token property 
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", //here we taking the create order URL in the post method
        {
           data:orderpaylod, //then order payload we stored in data variable and also we need to give the authorization token here 
           headers: {
                      'Authorization' : response.token, //here we are storing the token in token varible so we passing that token as authorization token here again this refer the current class and we alredy define one method for getting token hence ae are calling that method in to getr the token.
                      'Content-Type' : 'application/json' //also passing contenyt type that we get from the network tab 
           },
        }
    );
    const orderResponseJson = await orderResponse.json();  //here we are json object to stored the create order API response 
    console.log(orderResponseJson); //we are prininting the json in the terminal 
    const orderid = orderResponseJson.orders[0]; //here we are storing our crete id response in order varible 
    response.orderid = orderid; //so in this step we are storing the whterver response we get in line no 39 we storing that reponse in order id variable 
    
    return response;
} 
    }
module.exports ={APIutils}; //this apiutils are now accessible with any files 