const { test, expect } = require('@playwright/test'); 

class Orderfinal
{
    constructor(page)
    {
        this.page = page;   
        this.orders =  page.locator("tbody");
        this.rows =  page.locator("tbody tr"); 
        this.details = page.locator(".col-text");

    }

    async searchorderandselect(orderid)
    {
        await this.orders.waitFor();
        for (let i = 0; i < await this.rows.count(); i++)//we declare i which is less that rows.count 
        {
    const roworderid = await this.rows.nth(i).locator("th").textContent(); //here wr are extracting our order id from the orders list and checking that order id that we are fetched is matchiomg to our created order id 
    if (orderid.includes(roworderid)) 
        {
      await this.rows.nth(i).locator("button").first().click(); //here we click on the view button and we are using button locator cause button is specific for that particular rows.
      break;
        }
        }
    }

    async getorderid()
    {
        return await this.details.textContent(); 
    }

}
module.exports = {Orderfinal};
