/*
before each : executed before each tst case     : title
after each:   executed after each test case      : after each
before all:   executed once before all the test cases started its execution: visiting 
after all:    executed once after all the : close
* */
import {test} from '@playwright/test'
let page
test.beforeAll(async({browser})=>{
    page=await browser.newPage()
    await page.goto("http://www.google.com")
})
test.afterAll(async()=>{
    await page.close()
})
test.beforeEach(async()=>{
    console.log(await page.title())
})
test.afterEach(async()=>{
    console.log("after each")
})
test("clicking", async()=>
{
    
    await page.waitForTimeout(2000)
    await page.locator("//*[@id='gb']/div[1]/div[2]/a").click()
    await page.waitForTimeout(3000)
    
})
/*before all
   before eachj    test case      after each
after all 
* */