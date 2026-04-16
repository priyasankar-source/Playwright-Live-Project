//const {test} = require('@playwright/test');
const Login = require('../pages/login.js');
const AddtoCart = require('../pages/addtoCart.js');
const Purchase = require('../pages/purchase.js')
const data = JSON.parse(JSON.stringify(require('../utils/testData.json')));
const {test} = require('../utils/fixture.js');
const {expect} = require('@playwright/test');
/*test.beforeEach(async({page})=>{
    await page.goto("https://demoblaze.com/");
})*/

test('Select a product and Add to cart', async({login,page})=>{

   // const loginObj = new Login(page);
    const addtoCartObj = new AddtoCart(page);

    //await loginObj.clickLogin();
    //await loginObj.enterLoginCredentials(data.username,data.password);
    //await loginObj.validLogin();
    await addtoCartObj.selectProduct();
    await expect(addtoCartObj.addToCartLink).toContainText('Add to cart');
    const addtoCartMsg =await addtoCartObj.addtoCart();
    await expect(addtoCartMsg).toContain('Product added');


})

test('Select a product under Phones, Add to cart and Purchase', async({login,page})=>{

    //const loginObj = new Login(page);
    const addtoCartObj = new AddtoCart(page);
    const purchaseObj = new Purchase(page);

    //await loginObj.clickLogin();
    //await loginObj.enterLoginCredentials(data.username,data.password);
    //await loginObj.validLogin();
    await addtoCartObj.clickPhoneCategory();
    await addtoCartObj.selectProduct();
    await expect(addtoCartObj.addToCartLink).toContainText('Add to cart');
    const addtoCartMsg =await addtoCartObj.addtoCart();
    await expect(addtoCartMsg).toContain('Product added');
    await purchaseObj.clickCartLink();
    await purchaseObj.placeOrder();
    await purchaseObj.enterDetails();
    await purchaseObj.purchaseProduct();
    await expect(purchaseObj.thankyouMessage).toBeVisible();
    await purchaseObj.purchaseFinal();
})

test.only('Select a product under Monitors, Add to cart and Purchase', async({login,page})=>{

    //const loginObj = new Login(page);
    const addtoCartObj = new AddtoCart(page);
    const purchaseObj = new Purchase(page);

    //await loginObj.clickLogin();
    //await loginObj.enterLoginCredentials(data.username,data.password);
    //await loginObj.validLogin();
    await addtoCartObj.clickMonitorsCategory();
    await addtoCartObj.selectMonitor();
    await expect(addtoCartObj.addToCartLink).toContainText('Add to cart');
    const addtoCartMsg =await addtoCartObj.addtoCart();
    await expect(addtoCartMsg).toContain('Product added');
    await purchaseObj.clickCartLink();
    await purchaseObj.placeOrder();
    await purchaseObj.enterDetails();
    await purchaseObj.purchaseProduct();
    await expect(purchaseObj.thankyouMessage).toBeVisible();
    await purchaseObj.purchaseFinal();


})