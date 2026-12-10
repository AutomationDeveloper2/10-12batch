import {test} from "@playwright/test"
test("xpathbyattribute",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@name='username']").fill("Admin")
await page.locator("//input[@name='password']").fill("admin123")
await page.locator("//button[@type='submit']").click()
await page.waitForTimeout(2000)
})
test("xpathbytext",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[name='password']").fill("secret_sauce")
await page.locator(".submit-button").click()
await page.locator("//div[text()='Sauce Labs Backpack']").click()
await page.waitForTimeout(2000)
})
test("xpathbycontains",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[contains(@placeholder,'Amazon')]").fill("iphone")
await page.locator("//input[contains(@id,'submit-button')]").click()
await page.locator("//span[contains(text(),'iPhone 16 128 GB: 5G Mobile Phone with Camera Control')]").first().click()
await page.waitForTimeout(2000)
})
test("xpathbymultipleattribute",async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page")
await page.locator("//input[@placeholder='Search Wikipedia' and @title='Search Wikipedia [alt-f]']").
fill("hello")
await page.waitForTimeout(2000)
})
test("xpathBysurrounding",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/gift-cards")
await page.locator
("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click()
await page.waitForTimeout(2000)
})
test.only("xpathbystarts-with",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone")
await page.locator("//input[starts-with(@id,'nav-search')]").click()
await page.locator
("//span[starts-with(text(),'iPhone 16 128 GB: 5G Mobile Phone with Camera Control')]").first().click()
await page.waitForTimeout(2000)
})
test("xpathbyindex",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
//await page.locator("(//input[@value='Add to cart'])[4]").click()
//await page.waitForTimeout(2000)
// await page.locator("(//input[@value='Add to cart'])[last()]").click()
//await page.locator("(//input[@value='Add to cart'])[position()=3]").click()
await page.waitForTimeout(3000)
await page.locator("(//a[normalize-space(text())='Books'])[1]").click()
await page.waitForTimeout(3000)
})
test.only("xpathbyaxes",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("//input[@id='small-searchterms']").fill("laptop")
await page.locator("//input[@id='small-searchterms']/following-sibling::input").click()
await page.waitForTimeout(3000)
})