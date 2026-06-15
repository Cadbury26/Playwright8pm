//css

import{test,expect} from '@playwright/test'

test("csslocator",async function ({page}) {

    await page.goto("http://www.mycontactform.com")
    //await page.locator("input#user").fill("Hello")
    //await page.locator("input.txt_log").first().fill("abcd")
    //await page.locator("input[type='text']").fill("hi")
    //await page.locator("input[type^='te']").fill("hi")
    //await page.locator("input[type$='xt']").fill("hmm")
    //await page.locator("input[type*='ext']").fill("Bonjour")
    await page.waitForTimeout(3000)

    await page.locator("/html/body/div[3]/div[2]/div[1]/form/fieldset/div[2]/input").fill("hello")
    await page.waitForTimeout(2000)
    
})