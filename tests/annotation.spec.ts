import {test} from "@playwright/test"
test("test1",()=>{
console.log("test1 executed");
})
test.skip("test2",()=>{
    console.log("test2 executed");
})
test.only("test3",()=>{
    console.log("test3 executed");
})
test.fail("Annotationfail",async({page})=>{
  await page.goto("https://demowebshop.tricentiscom/")
})
test.fixme("Annotationfixme",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/")
})
test("Annotationslow",async({page})=>{
   // test.slow()
    console.log(test.info().timeout)
  await page.goto("https://demowebshop.tricentis.com/")
})
test("Annotationtimeout",async({page})=>{
     test.setTimeout(60000)
    console.log(test.info().timeout)
  await page.goto("https://demowebshop.tricentis.com/")
})
test.describe("login",()=>{
    test("valid login",({page})=>{
 console.log("valid login")
    })
    test("Invalid login",({page})=>{
 console.log("Invalid login")
    })
})
