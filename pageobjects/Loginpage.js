

class Loginpage{

constructor(page)
{
    this.page = page; // here we are declear local calss variable this.page so we can used it in entrie code
    this.signInbutton =  page.locator("#login"); // here this is used indicate that current class this is the variable of the class
    this.username =  page.locator("#userEmail");
    this.password =  page.locator("#userPassword");
}

async goTo()  //goto is the method for the weburl
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

async validlogin(username,password) //here we creating one function with arugumnet username and passowrd {Resuable utility }
{
    await this.username.type(username);
    await this.password.type(password);
    await this.signInbutton.click();
    await this.page.waitForLoadState('networkidle'); //This is use to get the products name in the list whenever network is in idle state.
}
}
 
module.exports = {Loginpage};