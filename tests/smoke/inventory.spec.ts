import { test, expect} from "../../src/base/BaseTest.spec"

test('inventory to check', async({ loginpage,config,basepage,inventorypage,page }) =>{
 await basepage.navigateTo(config.baseUrl);
    await loginpage.login('standard_user','secret_sauce');
    // await page.pause();
await page.waitForURL('**/inventory.html');
const count = await inventorypage.getList();
console.log(count);
const label: string[] = await inventorypage.getLabel();
console.log(label);

})