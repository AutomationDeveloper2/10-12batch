import {expect, test} from "@playwright/test"
test("dialog1",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
page.on('dialog',(dialog)=>{
console.log(dialog.type())
console.log(dialog.message())
if(dialog.type()==="alert")
{
    expect(dialog.message()).toContain("I am an alert box!")
    dialog.accept()
}
else if(dialog.type()==="confirm"){
 expect(dialog.message()).toContain("Press a button!")
 dialog.accept()
}
else if(dialog.type()==="prompt"){
 expect(dialog.message()).toContain("Please enter your name:")
 expect(dialog.defaultValue()).toContain("Harry Potter")
 dialog.accept("amruta")
}
})
    //simple alert 
    await page.locator("#alertBtn").click()
    //confirm alert 
    await page.locator("#confirmBtn").click()
    await expect(page.locator("#demo")).toContainText("You pressed OK!")
    //prompt alert 
    await page.locator("#promptBtn").click()
    await expect(page.locator("#demo")).toContainText("Hello amruta! How are you today?")
})

test.only("dialog2",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
page.once('dialog',(dialog)=>{
console.log(dialog.type())
console.log(dialog.message())
if(dialog.type()==="alert")
{
    expect(dialog.message()).toContain("I am an alert box!")
    dialog.accept()
}
else if(dialog.type()==="confirm"){
 expect(dialog.message()).toContain("Press a button!")
 dialog.accept()
}
else if(dialog.type()==="prompt"){
 expect(dialog.message()).toContain("Please enter your name:")
 expect(dialog.defaultValue()).toContain("Harry Potter")
 dialog.accept("amruta")
}
})
    //simple alert 
    await page.locator("#alertBtn").click()
    //confirm alert 
    await page.locator("#confirmBtn").click()
    await expect.soft(page.locator("#demo")).toContainText("You pressed Cancel!")
    //prompt alert 
    await page.locator("#promptBtn").click()
    await expect.soft(page.locator("#demo")).toContainText("User cancelled the prompt.")
})