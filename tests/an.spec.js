import{test} from '@playwright/test'
//annotations are keyword that contain some logical or conditional functionalities
//skip
//skip with condition => body --> condition
//only
//fail --will mark test as failure, will show error if the test doesn't fail
//fixme - also skips, can use skip or fixme --can add if we can sense that the test case will have error
//slow --slows the test time --triples the test time --1 test timout generally is 3000ms
test.describe("FIRSTGROUP",()=>{
test('test case one',async({page})=>{
    let a = 3
    let b = 4
    test.skip(a==b)
    console.log("test case 1")
})


test('test case two',async({page})=>{
    //.slow()
    console.log("test case 2")
})
})


test.describe("SECONDGROUP",()=>{
test('test case three',async({page})=>{
    console.log("test case 3")

})
})