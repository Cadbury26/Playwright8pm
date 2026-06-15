import {test, expect} from '@playwright/test'
test.only("keyboard events", async function({page})
//test("", asyn()=>{})
{
    await page.goto("http://www.mycontactform.com")
//control, tab, enter 
//type 
   // await page.type("locator", "text")
   await page.type("//*[@id='user']","hello")
// control + a
// control+ c
await page.keyboard.press('Control+A')
await page.keyboard.press('Control+C')
//password box -> tab
//down and up
await page.keyboard.down('Tab')
await page.keyboard.up('Tab')
//control+v
await page.keyboard.press('Control+V')
// move to login
await page.keyboard.down('Tab')
await page.keyboard.up('Tab')
// click on enter key
await page.waitForTimeout(3000)
await page.keyboard.down('Enter')
await page.keyboard.up('Enter')
await page.pause()
     })