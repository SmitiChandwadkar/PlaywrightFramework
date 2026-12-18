const { test, expect } = require('@playwright/test');

class Orderpl
{
    constructor(page)
    {
        this.page = page; 
      
        this.place = page.locator("[placeholder*=Country]")
        this.dropdown = page.locator(".ta-results"); 
        this.email = page.locator(".mt-5 [type='text']").first(); 
        this.submit = page.locator(".action__submit");
        this.confirmText = page.locator(".hero-primary");
        this.orderid = page.locator(".em-spacer-1 .ng-star-inserted");

                        
    }

    async Orderhistory(countryCode , countryName)
    {
        await this.place.type(countryCode ,{delay:100}); //here we used this method cause we want to select country while typing one by one cause that drop down is not initating when you enter direct text it suggesting when your enter one by one
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count(); 
         for (let i = 0; i < optionsCount; ++i) //here we are using for loop cause we want choose the 3 option from th dropdown
         {
    const text = await this.dropdown.locator("button").nth(i).textContent();//here nth(i) is used for array index n[0]meeans return first element n[1] means second element
    if (text.trim() === countryName)//we are using if condidtion for matching the text that we want to select from dropdown.
    {
      await this.dropdown.locator("button").nth(i).click();
      break;
    }

         }
    }

    async Verifyemail(username)
    {
        await (this.email).toHaveText(username);

    }

    async submitandgetorderid()
    {
        await this.submit.click();
        await expect (this.confirmText).toHaveText(" Thankyou for the order. "); 
        return this.orderid.first().textContent();
    }
    }

module.exports = {Orderpl};