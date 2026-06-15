import{test ,expect} from '@playwright/test'
test('learn buttons',async({page})=>{
    
        await page.goto("http://www.mycontactform.com")

        /*await page.getByRole('button',{name:'Login'}).dblclick();
        await page.waitForTimeout(2000)
        await page.getByRole('button',{name:'Login'}).click({button:'right'});*/

        let ele=await page.getByText('Help')
        await ele.hover();
        await ele.click();

        await page.pause();

        
}
)