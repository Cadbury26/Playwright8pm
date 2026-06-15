test('multiple pages tabs-navigation same-website', async () => {
    const browser=await chromium.launch()
    const context=await browser.newContext()
const  page1=await context.newPage()
await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
console.log(await page1.title())
// click on link in page1 -> page 2 will be opened
// beforeclicking 
const pagepromise=context.waitForEvent('page')
// click on
await page1.locator("//*[@id='app']/div[1]/div/div[1]/div/div[2]/div[3]/div[2]/p[2]/a").click()
// i wait wait for page promise
      const newpage=  await pagepromise
      console.log(await newpage.title())
      await page1.waitForTimeout(5000)
      await newpage.waitForTimeout(5000)
      await page1.close()
      await newpage.close()
})