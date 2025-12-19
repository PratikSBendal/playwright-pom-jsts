import { test as base } from '@playwright/test';
import { ConfigManager } from '../../core/ConfigManager';
import { LoginPage } from '../../pages/login/login.spec';
import { BasePage } from './BasePage.spec';
import { assert } from 'console';
import { InventoryPage } from '../../pages/inventory/inventory.spec';

type Fixtures = {
    config : any;
    loginpage : LoginPage;
    basepage : BasePage;
}

export const test = base.extend<Fixtures>({
    
    config: async ({}, use) => {
    const env = process.env.ENV || 'dev';
    const config = ConfigManager.load(env);
    await use(config);
  },

  basepage: async({page},use) =>{
    await use (new BasePage(page));
  },

    loginpage: async({ page }, use) =>{
        await use (new LoginPage(page));
  },
 
  inventorypage: async ({ page }, use) =>{
    await use (new InventoryPage(page));
  }

})

export { expect } from '@playwright/test';
