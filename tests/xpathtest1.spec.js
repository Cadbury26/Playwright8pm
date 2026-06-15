import{test ,expect} from '@playwright/test'
test('variant xpath',async({page})=>{
    
        await page.goto("https://www.mycontactform.com")
        //parent to child syntax: parentxpath//child::tagname
        /*let data = await page.locator("//*[@id='right_col_bottom']//child::p[4]").textContent()
        await page.waitForTimeout(3000)
        console.log(data)*/
        //child to parent //syntax: childxpath//parent::tagname
        //let ele = await page.locator("//*[@id='right_col_bottom']/p[2]//parent::div")
        //console.log(ele)
        /*let data1=await page.locator("//*[@id='right_col_bottom']//following-sibling::p[3]").textContent()
        await page.waitForTimeout(3000)
        console.log(data1)  */

       let d=await page.locator("//*[@id='right_col_bottom']/img//following-sibling::p[3]").textContent()
       console.log(d)  

})