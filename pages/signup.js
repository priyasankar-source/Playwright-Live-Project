
class Signup{

    constructor(page){
        this.page = page;
        this.signupButton = page.getByRole('link',{name:'Sign up'});
        this.usernameField = page.getByLabel('Username:');
        this.passwordField = page.getByLabel('Password:');
        this.signupLink = page.getByRole('button',{name:'Sign up'});
        this.closeButton = page.getByRole('button',{name:'Close'}).nth(1);
    }

    async clickSignup(){
          await this.signupButton.click();
    }

    async enterCredentials(username,password){
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
    }

    async signupDialog(){

    const [dialog] = await Promise.all([
            this.page.waitForEvent('dialog'),
            this.signupLink.click()
        ])
    
       console.log(dialog.message());
       const message = dialog.message();
       await dialog.accept();
       await this.page.pause();
       await this.page.screenshot({path:'screenshots/signup.png'});
       return message;
    

    }

    async singupClose(){
       await this.closeButton.click();
       await this.page.pause();
    }
}
module.exports = Signup;