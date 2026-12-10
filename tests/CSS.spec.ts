import { test } from "@playwright/test"
test("cssselector", async ({ page }) => {
    await page.goto("https://www.makemytrip.com/")
    await page.pause()
    // //id or tagname+id
    // await page.locator("#user-name").fill("standard_user")
    // // await page.locator("input#user-name").fill("standard_user")

    // //attribute or tagname+attribute 
    // await page.locator("[name='password']").fill("secret_sauce")
    // // await page.locator("input[name='password']").fill("secret_sauce")

    // //class or tagname+class
    // await page.locator(".submit-button").click()
    // // await page.locator("input.submit-button").click()
    // await page.waitForTimeout(2000)
})