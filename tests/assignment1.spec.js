import{test,expect} from '@playwright/test'

test("assignment1",async function({page})
{
    await page.goto("http://www.mycontactform.com");
    await page.getByRole('textbox',{name:'user'}).fill('Dhivyakarthi123');
    await page.getByLabel("Password:").fill("12345");
    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(5000);

})

test("assignment2",async function({page})
{
    await page.goto("https://demo.automationtesting.in/Register.html")
    await page.getByPlaceholder("First Name").fill("Archana")
    await page.getByPlaceholder("Last Name").fill("Vinith")
    await page.waitForTimeout(3000)
})
