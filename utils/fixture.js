const {test:base} = require('@playwright/test');  //renaming playwright default test to base
//const { use } = require('react');
const data = JSON.parse(JSON.stringify(require('../utils/testData.json')))
const Login = require('../pages/login.js');


exports.test = base.extend({      //base.extend creates a custom test setup , exports.test makes it resuable in other files
    login:async({page},use)=>{    //defines a fixture named login, by using page parameter, playwright provides browser page, use- for defining a fixture
        await page.goto("https://demoblaze.com/");
        const loginObj = new Login(page);
        await loginObj.clickLogin();
        await loginObj.enterLoginCredentials(data.username,data.password);
        await loginObj.validLogin();
        await use(page); // we can use this as test
    }
})