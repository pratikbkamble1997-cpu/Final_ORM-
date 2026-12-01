import { BaseClass } from "./basePage";
import {Page,Locator ,expect} from "@playwright/test"

export class LoginClass extends BaseClass
{

    readonly username:Locator 
    readonly password:Locator 
    readonly loginBtn:Locator 
    readonly invalidCred:Locator
    readonly usernameCntbeEmpty:Locator
    readonly PasswordCntbeEmpty:Locator

 constructor (page:Page)
{
    super(page)

    this.username= page.getByPlaceholder("Username")
    this.password = page.getByPlaceholder("Password")
    this.loginBtn = page.locator("button[type='submit']")
    this.invalidCred = page.locator(".toast-message")
    this.usernameCntbeEmpty = page.locator("#txtUsername-error")
    this.PasswordCntbeEmpty = page.locator("#txtPassword-error")


}

async enterUsername(usernamet:string)
{

    await this.enterText(this.username,usernamet)
}

async enterPassword(passwordt:string)
{

    await this.enterText(this.password,passwordt)
}

async clickLoginBtn()
{

    await this.click(this.loginBtn)
}

async verifyDasboradPage()
{
   await this.page.waitForLoadState("load")
    await expect(this.page).toHaveURL(/\/client\/#\/dashboard/);
}


async verifyErrorMsgUsername(text:string)
{

await this.elementVisibilty(this.usernameCntbeEmpty,text)
}


async verifyErrorMsgPassword(text:string)
{

await this.elementVisibilty(this.PasswordCntbeEmpty,text)
}


}