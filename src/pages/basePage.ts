import { Locator, Page, expect } from "@playwright/test";
import { text } from "node:stream/consumers";


export class BaseClass 
{

     page:Page;

    constructor(page:Page)

    {
        this.page = page;

    }

    async enterText(locator:Locator, text:string)
    {
        await locator.fill(text)

    }

    async click(locator:Locator)
    {
        await locator.click()

    }

    async elementVisibilty(locator:Locator,text:string)
{
    await this.page.waitForLoadState("load")
    await expect(locator).toHaveText(text)


}

















}