import{test} from '@playwright/test'

test.use({viewport:{width:1500,height:1000}})
test('retires',async function ({page}){

    await page.goto("https://www.google.com/")

})


