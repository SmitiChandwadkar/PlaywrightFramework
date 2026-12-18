/*const {test,expect} =require("@playwright/test");

test.only("Calender" ,async ({page}) => 
{
    const month = "6";
    const date = "15";
    const year = "2027";
    const expectedList = [month,date,year];


    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click(); //here we are taking the locator of the calender textbox 
    await page.locator(".react-calendar__navigation__label").click(); //here we clicking on the text or chossing the month and year
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();//here we are passing year parameter for chossing the year
    await page.locator(".react-calendar__year-view__months__month").nth(Number(month)-1).click(); //here we are selecting the month from calender but the month given in th date is in number format and on the page is in string fromt that's why we used Number parsing and array starts from 0 index that month-1 so it should give 5 month.
    await page.locator("//abbr[text()='"+date+"']").click(); //here we taking the xpath instead of css //abbr[text()= "15"] for date variable and then click on the button.
    
   const inputs = await page.locator(".react-date-picker__inputGroup__input"); //here we are taking one common locator for date textbox 
   for(let i=0;i<expectedList.length; i++)//we are using for loop to iterate throught 3 variable month date and year and we putted this 3 values in the one array.
   {
    const value =await inputs.nth(i).inputValue(); //here wr are iterate throught in the first iteration nthi is extracted i.e 0 th index that is 6 number and we are using inputvalue cause we are dynmically pposted in to the editbox
    expect(value).toEqual(expectedList[i]); //then we are checking the value that is extracted is equal to expectedlist 
   }
}

)*/