const {test,expect} =require ('@playwright/test');

//test.describe.configure({mode:'parallel'}) ; //here this method is used if your test file consists more than one tesctacses and now you want to execute is parallelly then you can used this method 
//test.describe.configure({mode:'Serial'}); // here serails mode is used when you want to execute your TC one by one if your TC are interdepent with each other in this mode the previous tc must be execute successfully then and then only it will execute the next TC 

test('visual testing', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible(); //here wr are cheking the textbox is visble or not
    await page.locator('#displayed-text').screenshot({path: 'ss.png'});
    await page.locator("#hide-textbox").click(); //here we are clicking on the hide button
    //await page.screenshot({path: 'screen.png'});
    await expect(page.locator("#displayed-text")).toBeHidden(); //here wr are again checking for checkbox is hidden or not

}

);

test.fixme('visual testing2', async({page})=>
{
    // The external British Council page has changed since the snapshot was recorded.
    await page.goto("https://takeielts.britishcouncil.org/take-ielts/test-format");
    expect(await page.screenshot()).toMatchSnapshot('ss2.png');
}
)