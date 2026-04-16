const { expect } = require("@playwright/test");

class Purchase{
    constructor(page){
        this.page = page;
         this.cartLink = this.page.getByRole('link',{name:'Cart'}).first();
         this.placeOrderLink = this.page.getByRole('button',{name:'Place Order'});
         this.nameField = this.page.locator('#name');
         this.countryField = this.page.locator('#country');
         this.cityField = this.page.locator('#city');
         this.creditCardField = this.page.locator('#card');
         this.monthField = this.page.locator('#month');
         this.yearField = this.page.locator('#year');
         this.purchaseButton = this.page.getByRole('button',{name:'Purchase'});
         this.okButton = this.page.getByRole('button',{name:'OK'})
         this.thankyouMessage = this.page.getByRole('heading',{name:'Thank you for your purchase!'});
         //this.page.locator('xpath=//div[@class="sa-icon sa-custom"]');
        

    }

    async clickCartLink(){
        //await this.page.waitForLoadState('networkidle');
        await this.cartLink.waitFor({state:'visible'});
        await this.cartLink.click();
    }

    async placeOrder(){
        await this.placeOrderLink.click();
    }

    async enterDetails(){

        await this.nameField.fill("Testname");
        await this.countryField.fill("Uae");
        await this.cityField.fill("Abudhabi");
        await this.creditCardField.fill("110022");
        await this.monthField.fill("April");
        await this.yearField.fill("2026");

    }

    async purchaseProduct(){
        await this.purchaseButton.waitFor({state:'visible'});
        await this.purchaseButton.click();
        
    }

    async purchaseFinal(){
         await this.okButton.click();
    }
}

module.exports=Purchase;