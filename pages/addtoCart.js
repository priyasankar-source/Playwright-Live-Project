class AddtoCart{
    constructor(page){
        this.page=page;
        this.productLink = this.page.getByRole('link',{name:'Nexus 6'});
        this.addToCartLink = this.page.getByRole('link',{name:'Add to cart'});
        this.phoneCategory = this.page.getByRole('link',{name:'Phones'});
        this.monitorCategory = this.page.getByRole('link',{name:'Monitors'});
        this.monitorProductLink = this.page.getByRole('link',{name:'Apple monitor 24'});
       
    }
    
    async selectProduct(){
        await this.productLink.waitFor();
        await this.productLink.click();
    }

    async addtoCart(){
        //await this.addToCartLink.click();

        const [dialog] = await Promise.all([
            this.page.waitForEvent('dialog'),
            this.addToCartLink.click()
        ])

        const addtoCartMessage = dialog.message();
        await dialog.accept();
        //await this.page.pause();
        return addtoCartMessage;


    }

    async clickPhoneCategory(){
       await this.phoneCategory.click();
    }

    async clickMonitorsCategory(){
        await this.monitorCategory.click();
    }

    async selectMonitor(){
        await this.monitorProductLink.click();
    }


}

module.exports=AddtoCart;