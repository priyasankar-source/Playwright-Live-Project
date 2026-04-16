//const {test} = require('@playwright/test')
const { expect } = require('playwright/test');
const Login = require('../pages/login.js');
const Logout = require('../pages/logout.js');
const data = JSON.parse(JSON.stringify(require('../utils/testData.json')));
const {test} = require('../utils/fixture.js')


/*test.beforeEach(async({page})=>{
     await page.goto("https://demoblaze.com/");
})*/


test('Verify if User is able to Logout', async({login,page})=>{
    //const loginObj  = new Login(page);
    const logoutObj = new Logout(page);

    //await loginObj.clickLogin();
    //await loginObj.enterLoginCredentials(data.username,data.password);
    //await loginObj.validLogin();
    await logoutObj.userLogout();
    await expect(logoutObj.loginLink).toBeVisible();
})