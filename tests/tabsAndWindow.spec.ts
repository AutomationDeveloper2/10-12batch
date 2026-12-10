import {expect, test} from "@playwright/test"
import { isAwaitExpression } from "typescript/unstable/ast"
test("newtab",async({browser})=>{
   let context=await browser.newContext()
   let parentpage=await context.newPage()
await parentpage.goto("https://testautomationpractice.blogspot.com/")
let [childtab]=await Promise.all([
     context.waitForEvent('page'),
    parentpage.locator("//button[text()='New Tab']").click()
])
childtab.waitForLoadState('load')
await expect(childtab).toHaveURL("https://www.pavantestingtools.com/")
console.log(childtab.url())
console.log(await childtab.title())
})

test("newtab1",async({browser})=>{
   let context=await browser.newContext()
   let parentpage=await context.newPage()
await parentpage.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")
let [childtab]=await Promise.all([
     context.waitForEvent('page'),
    parentpage.locator("//button[text()='view more']").first().click()
])

let text=await childtab.locator("//h1[text()='Luxury Watch']").textContent()
console.log(text)
await expect(childtab.locator("//h1[text()='Luxury Watch']")).
toHaveText("Luxury Watch")
})

test("newwindow",async({browser})=>{
   let context=await browser.newContext()
   let parentpage=await context.newPage()
await parentpage.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")
let [childwindow]=await Promise.all([
     parentpage.waitForEvent('popup'),
    parentpage.locator("//button[text()='view more']").first().click()
])
await expect(childwindow).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1")
})


test("mutiplewindow",async({browser})=>{
   let context=await browser.newContext()
   let parentpage=await context.newPage()
await parentpage.goto("https://www.shoppersstack.com/products_page/70")
let [childwindows]=await Promise.all([
     parentpage.waitForEvent('popup'),
    parentpage.locator("#compare").click()
])
await parentpage.waitForTimeout(2000)
let allwindow=context.pages()
console.log(allwindow.length)
console.log(allwindow[0].url())
console.log(allwindow[1].url())
console.log(allwindow[2].url())
console.log(allwindow[3].url())

for(const pw of allwindow){
   const title=await pw.title()
   if(title.includes("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!")){
      await pw.setViewportSize({width:1366,height:768})
     let serachfield= pw.locator("[placeholder='Search for Products, Brands and More']").first()
     await serachfield.fill("iphone")
     await expect(serachfield).toHaveValue("iphone")
   }
}
})

test.only("mutiplewindow1",async({browser})=>{
   let context=await browser.newContext()
   let parentpage=await context.newPage()
await parentpage.goto("https://testautomationpractice.blogspot.com/")
let [childwindows]=await Promise.all([
     parentpage.waitForEvent('popup'),
    parentpage.locator("#PopUp").click()
])
await parentpage.waitForTimeout(2000)
})