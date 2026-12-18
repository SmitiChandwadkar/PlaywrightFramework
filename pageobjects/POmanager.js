const {Loginpage} = require('./Loginpage'); //here two dots means outside the folder 
const { cartpage } = require('./cartpage');
const {dashboard} = require('./dashboard');
const {Orderpl} = require('./Orderpl');
const { Orderfinal } = require('./Orderfinal');

class POmanager
{
    constructor(page)
    {
         this.page = page;
         this.loginObj = new Loginpage(this.page);  //here we are declaring the class varible with this keyword indicate that this the part of the current class
         this.dashboardobj = new dashboard(this.page); //here this.page cause we are sending the page as as constructor argument 
         this.cartobj = new cartpage(this.page);
         this.orderobj = new Orderpl(this.page);
         this.reviewobj = new Orderfinal(this.page);
    }

getLoginPage()
{
    return this.loginObj;
}

gotoDashboard()
{
    return this.dashboardobj;
}

addtocart()
{
    return this.cartobj;
}

getorderhistorypage()
{
    return this.orderobj;
}

getorderreviewpage()
{
    return this.reviewobj;
}
}
module.exports = {POmanager};