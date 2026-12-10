import {expect,Locator, test} from "@playwright/test"
test("getByAltText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
 let logo:Locator=page.getByAltText("Tricentis Demo Web Shop",{exact:true})
 await expect(logo).toBeVisible()
})
test("getBytext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let text:Locator=page.getByText("Featured products")
    await expect(text).toBeVisible()
})
test("getByRole",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
   await page.getByRole("link",{name:'Register'}).click()
   await page.getByRole("radio",{name:'Male',exact:true}).click()
   await page.getByRole("textbox",{name:'First name:'}).fill("amruta")
    await page.pause()
   await page.getByRole("textbox",{name:'Password:',exact:true}).fill("amruta")
  // await page.waitForTimeout(3000)
   //lastname,email,password,confirm password,register

})
test("getByLabel",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
   await page.getByRole("link",{name:'Log in'}).click()
   await page.getByLabel("Email:").fill("abc@gmail.com")
   await page.getByLabel("Password:").fill("12345678")
   await page.waitForTimeout(2000)
})
test("getByplaceholder",async({page})=>{
    await page.goto("https://www.amazon.in/")
   await page.getByPlaceholder("Search Amazon.in").fill("mobiles")
   await page.waitForTimeout(2000)
})
test("getByTitle",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
   await page.getByTitle("Show details for Build your own cheap computer")
   .first().click()
   await page.waitForTimeout(2000)
})
test.only("getByTestid",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
   await page.getByTestId("username").fill("amruta")
   await page.waitForTimeout(2000)
})
