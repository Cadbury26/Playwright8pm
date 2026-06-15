import{test ,expect} from '@playwright/test'

test.skip('datepicker', async ({page})=>
{
/*inline=> iframe handling
acts like a independant window embedded within main page
webelements-> inside the frame
switch your control to that frame 
* */
await page.goto("https://jqueryui.com/datepicker/")
// switch into the frame
const f=await page.frameLocator("//*[@id='content']/iframe")

await page.waitForTimeout(2000)

// datebox
await f.locator("#datepicker").click()
await page.waitForTimeout(2000)

//month
await f.locator("//*[@id='ui-datepicker-div']/div/a[2]/span").click()
await page.waitForTimeout(2000)

//day
await f.locator("//*[@id='ui-datepicker-div']/table/tbody/tr[1]/td[2]/a").click()
await page.waitForTimeout(4000)
})

test.skip("mouse handling-drag and drop", async function({page})
//test("", asyn()=>{})
{
    await page.goto("https://jqueryui.com/droppable/")
   
   let f= await page.frameLocator("//*[@id='content']/iframe")
   let s=await f.locator("div#draggable")
   let target=await f.locator("div#droppable")
   await s.dragTo(target)
   await page.waitForTimeout(3000)
})

//Alert with ok button //Simple alert

test.skip("alert with ok button", async function({page})
//test("", asyn()=>{})
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //dialog window handler// write before trigerring the event 
    page.on('dialog',async dialog=>{
        await page.waitForTimeout(3000)
        expect (dialog.type()).toContain('alert')
        expect (dialog.message()).toContain("I am an alert box!")
        await dialog.accept()
    })
    await page.waitForTimeout(3000)
// click on alert box 
await page.click("//*[@id='alertBtn']")
   
   
   await page.waitForTimeout(3000)
})

//alert with okay and dismiss button //confirmation alert
test.skip("confirm with ok and cancel", async function({page})
//test("", asyn()=>{})
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //dialog window handler// write before trigerring the event 
    page.on('dialog',async dialog=>{
        await page.waitForTimeout(3000)
        expect (dialog.type()).toContain('confirm')
        expect (dialog.message()).toContain("Press a button!")
        //await dialog.accept()//ok
         await dialog.dismiss()
    })
    //await page.waitForTimeout(3000)
// click on alert box 
await page.click("#confirmBtn")
await page.waitForTimeout(3000)
//checking message that is displayed after clicking on ok button
await expect(page.locator("//*[@id='demo']")).toContainText("You pressed Cancel!")
})

//prompt alert

test("prompt dialog box ", async function({page})
//test("", asyn()=>{})
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //dialog window handler// write before trigerring the event 
    page.on('dialog',async dialog=>{
        await page.waitForTimeout(3000)
        expect (dialog.type()).toContain('prompt')
        expect (dialog.message()).toContain("Please enter your name:")
        expect(dialog.defaultValue()).toContain("Harry Potter")
        await dialog.accept(dialog.defaultValue())//value
    })
    //await page.waitForTimeout(3000)
// click on alert box 
await page.click("//*[@id='promptBtn']")
await page.waitForTimeout(3000)
//checking message that is displayed after clicking on ok button
await expect(page.locator("//*[@id='demo']")).toHaveText("Hello Harry Potter! How are you today?")
})