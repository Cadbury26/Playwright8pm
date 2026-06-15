import {test, expect, chromium} from '@playwright/test'
test(' two tabs ',async()=>{
   let browser= await chromium.launch()
   let context=await browser.newContext()
let page1=await context.newPage()
let page2=await context.newPage()
await page1.goto("http://www.facebook.com")
console.log(await page1.title())
expect(page1).toHaveTitle('Facebook')
await page2.goto("http://www.google.com")
console.log(await page2.title())
expect(page2).toHaveTitle('Google')
let pages=await context.pages()
console.log("number of pages "+ pages.length)
})

test.only('two tabs-navigation',async({browser})=>
{
    let context=await browser.newContext()
    let page1=await context.newPage()
    let page2=await context.newPage()
    //tab1
    await page1.goto("http://www.google.com")
//tab2
await page2.goto("http://www.facebook.com")
await page1.bringToFront()
console.log("tab1-title",await page1.title())
await page2.bringToFront()
console.log("tab2-title",await page2.title())
//back to tab1
await page1.bringToFront()
await page1.locator("#APjFqb").type("hi")
await page1.waitForTimeout(4000)
await page2.waitForTimeout(4000)
await page1.close()
await page2.close()
})