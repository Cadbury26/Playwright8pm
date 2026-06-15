import{test ,expect} from '@playwright/test'
test('learn buttons',async({page})=>{
    
        await page.goto("https://www.letskodeit.com/practice")

        //radio buttons

        //Method 1
        /*await page.locator("input#bmwradio").click();
        await page.waitForTimeout(2000)
        await page.locator("input#benzradio").click();
        await page.waitForTimeout(2000)
        await page.locator("input#hondaradio").click();
        await page.waitForTimeout(2000)*/

       /* Method 2
        await page.locator("//input[@type = 'radio']").first().click();
        await page.waitForTimeout(2000);
        await page.locator("//input[@type = 'radio']").nth(1).click();
        await page.waitForTimeout(2000);*/
        await page.locator("//*[@id='carselect']").selectOption({index:1})
        await page.waitForTimeout(2000);
        await page.screenshot({path:'screenshot1.png',fullPage:true})

       // expect(page.locator("//input[@type = 'radio']").last()).toBeChecked();

        //Checkboxes

        //method1
        /*await page.locator("input#bmwcheck").click();
        await page.locator("input#benzcheck").click();
        await page.locator("input#hondacheck").click();*/

        //method2
        /*await page.locator("//input[@type = 'checkbox']").first().click();
        await page.waitForTimeout(2000);
        await page.locator("//input[@type = 'checkbox']").nth(1).click();
        await page.waitForTimeout(2000);
        await page.locator("//input[@type = 'checkbox']").nth(2).click();
        await page.waitForTimeout(2000);

        expect(page.locator("//input[@type = 'checkbox']").nth(2)).toBeChecked();

        //method 3

        let checkboxes = await page.locator("//input[@name = 'cars'&& @type = 'checkbox']")
        let count = await checkboxes.count()
        for(let i=0;i<count;i++){
            await checkboxes.nth(i).check()
            console.log(i)
            await expect(checkboxes.nth(i)).toBeChecked()
        }*/






        
})