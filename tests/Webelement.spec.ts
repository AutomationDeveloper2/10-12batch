import {Locator, test} from "@playwright/test"
test("fill",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/gift-cards")
await page.locator("input#small-searchterms").fill("mobile")
await page.waitForTimeout(2000)
await page.locator("input#small-searchterms").fill("hello")
await page.waitForTimeout(2000)
}) 
test("type",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/gift-cards")
await page.locator("input#small-searchterms").type("mobile")
await page.waitForTimeout(2000)
await page.locator("input#small-searchterms").type("hello")
await page.waitForTimeout(2000)
})
test("clear and click",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/gift-cards")
await page.locator("input#small-searchterms").type("mobile")
await page.waitForTimeout(2000)
await page.locator("input#small-searchterms").clear()
await page.waitForTimeout(2000)
await page.locator("input#small-searchterms").fill("hello")
await page.click(".button-1.search-box-button")
})
test("innerText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com")
// let text:string=await page.locator("//a[text()='$25 Virtual Gift Card']").innerText()
// console.log(text)
let alltext:Locator= page.locator(".product-title")
//console.log(await alltext.nth(2).innerText())
let count=await alltext.count()
for(let i=0;i<count;i++){
    console.log(await alltext.nth(i).innerText())
}
})
test("textcontent",async({page})=>{
await page.goto("https://demowebshop.tricentis.com")
// let text:string=await page.locator("//a[text()='$25 Virtual Gift Card']").textcontent()
// console.log(text)
let alltext:Locator= page.locator(".product-title")
//console.log(await alltext.nth(2).textcontent())
let count=await alltext.count()
for(let i=0;i<count;i++){
    console.log(await alltext.nth(i).textContent())
}
})
test("allinnerText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com")
let alltext:string[]= await page.locator(".product-title").allInnerTexts()
 console.log(alltext)
})
test
("alltextcontent",async({page})=>{
await page.goto("https://demowebshop.tricentis.com")
let alltext:string[]= await page.locator(".product-title").allTextContents()
 console.log(alltext)
})
test("inputvalue",async({page})=>{
await page.goto("https://demowebshop.tricentis.com")
let textfield= page.locator("input#small-searchterms")
await textfield.fill("hello")
console.log(await textfield.inputValue())
})
test("getAttribute",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let textfield= page.locator("input#small-searchterms")
console.log(await textfield.getAttribute("type"))
console.log(await textfield.getAttribute("class"))
console.log(await textfield.getAttribute("id"))
})
test("all",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let alltext:Locator[]=await page.locator(".product-title").all()
for(let a of alltext){
    console.log(await a.innerText())
}
})
test("isvisible",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[name='password']").fill("secret_sauce")
await page.locator(".submit-button").click()
let img=page.locator("[alt='Sauce Labs Backpack']");
await page.waitForTimeout(3000)
console.log(await img.isVisible())
})
test("isenabled",async({page})=>{
await page.goto("https://www.instagram.com/")
await page.locator("[name='email']").fill("amruta")
await page.locator("[name='pass']").fill("123")
let button= page.locator("[aria-label='Log In']")
console.log(await button.isEnabled())
})
test("isdisabled",async({page})=>{
await page.goto("https://www.instagram.com/")
await page.locator("[name='email']").fill("amruta")
await page.locator("[name='pass']").fill("123")
let button= page.locator("[aria-label='Log In']")
console.log(await button.isDisabled())
})
test("iseditable",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let inputfield= page.locator("input#small-searchterms")
console.log(await inputfield.isEditable())
})
test("check and uncheck",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
await page.locator("#female").check()
//checkbxes
await page.locator("#monday").check()
await page.locator("#saturday").check()
await page.waitForTimeout(3000)
await page.locator("#monday").uncheck()
await page.locator("#saturday").uncheck()
await page.waitForTimeout(3000)
})
test("ichecked",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//radio
console.log(await page.locator("#female").isChecked())//false
await page.locator("#female").check()
console.log(await page.locator("#female").isChecked())//true
})

test.only("waifor",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[name='password']").fill("secret_sauce")
await page.locator(".submit-button").click()
let img=page.locator("[alt='Sauce Labs Backpack']");
await page.locator("[alt='Sauce Labs Backpack']").waitFor
({state:'visible',timeout:1000})
console.log(await img.isVisible())
})
