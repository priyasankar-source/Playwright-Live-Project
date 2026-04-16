class Login{

    constructor(page){
        this.page = page;
        this.loginLink = this.page.getByRole('link',{name:'Log in'});
        this.usernameField = this.page.locator('#loginusername');
        this.passwordField = this.page.locator('#loginpassword');
        this.loginButton = this.page.getByRole('button',{name:'Log in'});
        this.loggedinUser = this.page.locator('#nameofuser');
    }

    async clickLogin(){
        await this.loginLink.click();
    }
    
    async enterLoginCredentials(username,password){
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);

    }

    async validLogin(){
        await this.loginButton.click();
        //await this.page.waitForLoadState('networkidle');
        //await this.loggedinUser.waitFor({state:'visible'});
        await this.page.screenshot({path:'screenshots/ValidLogin.png'})
        await this.page.pause();
    }

    async invalidLogin(){

         const [dialog] = await Promise.all([
            this.page.waitForEvent('dialog'),
            this.loginButton.click()
        ])
    
       console.log(dialog.message());
       await dialog.accept();
        await this.page.screenshot({path:'screenshots/InvalidLogin.png'})
        await this.page.pause();
        
    }
    

    
}

module.exports=Login;