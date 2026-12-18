class dashboard
{
    constructor(page)
    {
        this.page = page;
        this.products =page.locator(".card-body");
        this.productNames = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*=cart]");
        this.myorder = page.locator("button[routerlink*='myorders']");
    }

async searchProduct(productName)
{
       // await page.locator(".card-body b").first().waitFor();
        const titles =await this.productNames.allTextContents(); // to print the all products types on the page 
        console.log(titles);
    
        const count = await this.products.count(); //here we use count method cause we are getting here count of the products 
        for(let i=0;i<count;++i)  //here we used for loop to get products name one by one
        {
           if(await this.products.nth(i).locator("b").textContent() === productName ) // here we use if condition to itrate through the page and find the product that we want to add in the cart so we are checking with tag b so tag b is the css for products name then we get text from textContent method and matching with our defined product name 
            {
                //add to cart 
                const cartResponse = this.page.waitForResponse("https://rahulshettyacademy.com/api/ecom/user/add-to-cart");
                await this.products.nth(i).locator("text= Add To Cart").click();//added a product in teh cart 
                await cartResponse;
                break;
            }
        }
}

async navigateToCart()
{
     await this.cart.click();
}

async navigatetoorder()
    {
        await this.myorder.click();
    }
}

module.exports = {dashboard};