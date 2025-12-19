import { Locator, Page } from '@playwright/test';
import { BasePage } from '../../src/base/BasePage.spec';

export class LoginPage extends BasePage 
{
username : Locator;
password : Locator;
loginbutton : Locator;

constructor (page : Page)
{
    super(page);
    this.username = page.locator("#user-name");
    this.password = page.locator("#password");
    this.loginbutton = page.locator("#login-button");
}


async login (user : string, pass : string)
{
    await this.type(this.username,user);
    await this.type(this.password,pass);
    await this.click(this.loginbutton);
}
}