import{test ,expect} from '@playwright/test'
test('learn dropdowns',async({page})=>{
    
       /* await page.goto("https://www.letskodeit.com/practice")
//can give both visible text and value in selectOption method
        await page.locator("#carselect").selectOption("Honda");
        await page.waitForTimeout(2000)
})*/

await page.goto("https://www.letskodeit.com/practice")
await page.locator("//*[@id='multiple-select-example']").selectOption(["Apple","Orange","Peach"])
await page.waitForTimeout(2000)

})   