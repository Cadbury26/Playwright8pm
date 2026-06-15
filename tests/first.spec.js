import{test,expect} from '@playwright/test'

test("first test case", async function ({page}) {

    console.log("first")
    
})

test("second test case", async function({page}) {

expect(100).toBe(100)
})

test("third test case", async function({page})
{
    expect("Archana").toContain("ana")
})

test("fourth test case", async function({page}){
    let a = 50
    let b = 20
    expect(a<b).toBeFalsy()
})

test("fifth test case",async function({})
{
    expect("Archana".includes("cha")).toBeTruthy()
})