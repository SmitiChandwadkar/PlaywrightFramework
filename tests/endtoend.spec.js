const {test ,expect} = require('@playwright/test');

test.only('Client page',async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const products =page.locator(".card-body");
    const email = "tinarai@gmail.com";
    const productName = 'ZARA COAT 3';
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());

    await page.getByPlaceholder("email@example.com").fill("tinarai@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Pass@123");
    await page.getByRole('button' ,{name : "Login"}).click();

    await page.locator(".card-body b").first().waitFor();
    
    const cartResponse = page.waitForResponse("https://rahulshettyacademy.com/api/ecom/user/add-to-cart");
    await page.locator(".card-body").filter({hasText :"ADIDAS ORIGINAL"}).getByRole("button" ,{name:"Add To Cart"}).click();
    await cartResponse;
 
    await page.getByRole("listitem").getByRole("button" ,{name:"  Cart "}).click();

 await page.locator("div li").first().waitFor(); //here we are using this cause we have to until the item which are added in the cart shiould take time to load so this will help to wait until until item get loaded.Alos one another reason we are using cause isvisble method is not automatically wait 
 await expect(page.getByText("ADIDAS ORIGINAL")).toBeVisible();
 await page.getByRole("button" ,{name : "Checkout"}).click();

 await page.getByPlaceholder("Select Country").pressSequentially("ind"); //here we used this method cause we want to select country while typing one by one cause that drop down is not initating when you enter direct text it suggesting when your enter one by one
 
 await page.getByRole("button", {name :" India"}).nth(1).click();

    await page.getByText("Place Order ").click();//we are clicking on the place order button
    await expect (page.getByText(" Thankyou for the order. ")).toBeVisible(); //here we are matching the text from place order screen 
    }
);