import {Given,When, Then} from "@cucumber/cucumber"
import { LoginClass } from "../pages/loginPage";
import { page } from "../hooks/hooks";
import 'dotenv/config';

let lgn:LoginClass

Given('user navigates to app url',async function () {
 
   lgn = new LoginClass(page) 

    await page.goto(process.env.APP_URL!)
});

When('user enter valid username',async function () {

await lgn.enterUsername(process.env.USER!)

});

When('enter valid password',async function () {
  
    await lgn.enterPassword(process.env.PASSWORD!)
});

When('user click Login button',async  function () {

await lgn.clickLoginBtn()
});


Then('user should be sucessfully naviagted to dasboard page',async function () {
 
    await lgn.verifyDasboradPage()

});


/////////Senario 2 Blank /////////

When('user enter blank username',async function () {
 

    await lgn.enterUsername("")
});

When('enter blank password',async function () {

    await lgn.enterPassword("")


});

Then('user should not be able to login and should see error messages {string} and {string}', async function (string, string2) {


    await lgn.verifyErrorMsgUsername(string)
    await lgn.verifyErrorMsgPassword(string2)

  });