const {test,expect} = require('@playwright/test');
const data = JSON.parse(JSON.stringify(require('../utils/testData.json')));
const dataset = JSON.parse(JSON.stringify(require('../utils/parameterizedData.json')));
const Login = require('../pages/login.js');



test.beforeEach(async({page})=>{
    await page.goto("https://demoblaze.com/");
})

test('Verify if user is able to Login', async({page})=>{

    const loginObj = new Login(page);
    await loginObj.clickLogin();
    await loginObj.enterLoginCredentials(data.username,data.password);
    await loginObj.validLogin();
    await expect(loginObj.loggedinUser).toHaveText('Welcome '+data.username); 
    console.log(await(loginObj.loggedinUser).textContent());
    console.log("user logged in successfully");

})


for(const data of dataset){

test.only(`Inavlid Login using ${data.username} and ${data.password}`,async({page})=>{

        const loginObj = new Login(page);
        await loginObj.clickLogin();
        await loginObj.enterLoginCredentials(data.username,data.password);
        await loginObj.invalidLogin();
        await expect(loginObj.loginLink).toBeVisible();


})
}
