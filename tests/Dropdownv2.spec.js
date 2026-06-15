import {test,expect} from '@playwright/test'
test("autosuggestion", async function({page})
//test("", asyn()=>{})
{
    await page.goto("https://jqueryui.com/autocomplete/")
    // autosuggestion
    //step1
    // get into the frame
    let f=await page.frameLocator("//*[@id='content']/iframe")
    // step2: find the autocomplete-> letter a
    await f.locator("#tags").fill("a")
    //step3: wait for the option box to appear
    await f.locator("#ui-id-1").waitFor()
    //stp4: collecting all the options and storing it in a variable
    let options=await f.locator("#ui-id-1 li").all()
    //step5: iterating through the options, selecting java
    for(let o of options)
    {
        // get the text of each element during iteration and storing it
        let text=await o.textContent()
        if(text.trim()==='Java')
        {
            await o.click()
            break
        }
    }

})