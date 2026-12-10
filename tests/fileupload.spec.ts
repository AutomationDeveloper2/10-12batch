import {expect, test} from "@playwright/test"
import path from "path"
test("fileupload",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//from local system  //single file 
// await page.locator("#singleFileInput").setInputFiles("C:/Users/Qsp/Documents/playwright/Assertion.pdf")
// await page.locator("//button[text()='Upload Single File']").click()
// await expect(page.locator("#singleFileStatus")).toContainText("Assertion.pdf")

// //multiple file
// await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Qsp/Documents/playwright/Assertion.pdf",
//     "C:/Users/Qsp/Documents/playwright/Commands.pdf"])
// await page.locator("//button[text()='Upload Multiple Files']").click()
// await expect(page.locator("#multipleFilesStatus")).toHaveText(/Assertion\.pdf[\s\S]*Commands\.pdf/)

//from project 
//single
// await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../upload/demo.txt")])
// await page.locator("//button[text()='Upload Single File']").click()
// await expect(page.locator("#singleFileStatus")).toContainText("demo.txt")
 //multiple file
await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../upload/demo.txt")
    ,path.join(__dirname,"../upload/playwright.txt"),])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText(/demo\.txt[\s\S]*playwright\.txt/)
//remove 
await page.locator("#multipleFilesInput").setInputFiles([])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText("No files selected.")
})