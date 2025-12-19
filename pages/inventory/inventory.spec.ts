import { Locator, Page,  } from '@playwright/test';
import { BasePage } from '../../src/base/BasePage.spec';

export class InventoryPage extends BasePage
{
    listinventory : Locator;
    getinventorylabel : Locator;

    constructor (page : Page)
    {
        super(page);
        this.listinventory = page.locator("//div[@id='inventory_container']//descendant::div[@class='inventory_item']");
        this.getinventorylabel = page.locator("//div[@id='inventory_container']//descendant::div[@class='inventory_item']//descendant::div[@class='inventory_item_description']//descendant::a");
        
    }

    async getList()
    {
    return await this.getCount(this.listinventory);
    }

    async getLabel()
    {
        return await this.getArrayText(this.getinventorylabel);
    }
}