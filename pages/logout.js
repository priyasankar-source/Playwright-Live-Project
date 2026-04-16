class Logout{
    constructor(page){
        this.page = page;
        this.logoutLink = this.page.getByRole('link',{name:'Log out'});
        this.loginLink = this.page.getByRole('link',{name:'Log in'});
    }

    async userLogout(){
        await this.logoutLink.waitFor({state:'visible'});
        await this.logoutLink.click();
    }
}

module.exports=Logout;