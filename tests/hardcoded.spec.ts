import {test} from "@playwright/test"
// test.use({actionTimeout:20000})
test.only("autowait1",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@name='username']").fill("Admin")
await page.waitForTimeout(2000)
await page.locator("//input[@name='password']").fill("admin123")
await page.waitForTimeout(2000)//pause
await page.locator("//button[@type='submit']").click()
})
test("hardcoded",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("input#twotabsearchtextbox").fill("shoes")
await page.waitForTimeout(2000)
let autosuggestion:string[]=await page.locator("//div[@role='row']")
.allInnerTexts()
console.log(autosuggestion)
})