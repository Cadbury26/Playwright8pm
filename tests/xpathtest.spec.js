import{test ,expect} from '@playwright/test'
test('workout',async({page})=>{
await page.goto("https://www.mycontactform.com")
// relative xpath:  starts with //
// syntax:   //*[@attribute='value']   or //tagname[@attribute='value']
await page.locator("//input[@id='user']").fill("hello")// 3-> 1
await page.waitForTimeout(3000)
await page.locator("//input[@name='pass']").fill("bye")// all => 1
await page.waitForTimeout(3000)

await page.locator("//*[@id='right_col_top']/form/div/input").click();

})

import{test ,expect} from '@playwright/test'
test('dynamic xpath',async({page})=>{
    
        await page.goto("https://www.mycontactform.com")
        // relative xpath:  starts with //
        // syntax:   //*[@attribute='value']   or //tagname[@attribute='value']
        //await page.locator("//input[@id='user']").fill("hello")// 3-> 1
        //await page.waitForTimeout(3000)
        //await page.locator("//input[@name='pass']").fill("bye")// all => 1
        //await page.waitForTimeout(3000)
        //using following target element tagname by using exiting xpath
       // await page.locator("//input[@id='user']//following::input[2]").click();
        //using preceeding target element tagname
        await page.locator("//*[@id='right_col_top']/form/div/input//preceeding::input[2]").fill("hi")
        
})