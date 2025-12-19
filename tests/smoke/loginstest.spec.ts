import { test,expect } from "../../src/base/BaseTest.spec";

test('login user',async({ loginpage,config,basepage,page }) => {
    await basepage.navigateTo(config.baseUrl);
    await loginpage.login('standard_user','secret_sauce');
    // await page.pause();
await page.waitForURL('**/inventory.html'); // make sure login finished
await basepage.click('//*[@id="add-to-cart-sauce-labs-backpack"]');
await basepage.click('#shopping_cart_container');
await basepage.click('#checkout');
await basepage.type('#first-name','firstname');
await basepage.type('#last-name','lastname');
await basepage.type('#postal-code','400001');
await basepage.click('#continue');
await basepage.click('#finish');
await basepage.click('#back-to-products');

// await page.pause();
  // await page.context().storageState({ path: '../../' });
})


// test('click on button after login',async({basepage}) => {
//   await basepage.click('//*[@id="add-to-cart-sauce-labs-backpack"]');
// })