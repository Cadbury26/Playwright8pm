import{test,expect} from '@playwright/test'

test.skip("locators1-getByPlaceholder", async function({page})

{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.getByPlaceholder("username").fill("Admin")
    await page.getByPlaceholder("password").fill("admin123")
    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(3000)
})

test("locators1-getByLabel", async function({page})

{
    await page.goto("http://www.mycontactform.com")
    await page.getByLabel("User Name:").fill("Dhivyakarthi123")
    await page.getByLabel("Password:").fill("12345")
    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(3000)
})



