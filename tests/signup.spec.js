const {test,expect} = require('@playwright/test');
const data = JSON.parse(JSON.stringify(require('../utils/testData.json')));
const Signup = require('../pages/signup.js');

test.beforeEach(async({page})=>{
    await page.goto("https://demoblaze.com/");
})

test.only('Verify if user is able to Signup',async({page})=>{

    const signupObj = new Signup(page);
    await signupObj.clickSignup();
    await signupObj.enterCredentials(data.username,data.password);
    const message = await signupObj.signupDialog();
    await expect(message).toContain('Sign up successful');

});

test('Verify SignUp Close functionality',async({page})=>{
    const closeObj = new Signup(page);
    await closeObj.clickSignup();
    await closeObj.enterCredentials(data.username,data.password);
    await closeObj.singupClose();
})

