import { expect, test} from "@playwright/test"
test("withoutassertion",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/")
   let actualresult=page.url()
   let expectresult="https://www.youtube.com/user/nopCommerce"
   if(actualresult==expectresult){
    console.log("pass")
   }
   else{
    console.log("fail")
   }
})
test("autoRetryingAssertion",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/")
   //tohaveurl
   await expect(page).toHaveURL("https://demowebshop.tricentis.com/")
   //tohavetitle
   await expect(page).toHaveTitle("Demo Web Shop")

   //tobevsisble
  let logo= page.locator("[alt='Tricentis Demo Web Shop']")
  await expect(logo).toBeVisible()

  //tohavevalue
let textfiled=page.locator("input#small-searchterms");
await textfiled.fill("amruta")
await expect(textfiled).toHaveValue("amruta")

//tohavetext
 await expect(page.locator("//a[.='$25 Virtual Gift Card']")).
 toHaveText("$25 Virtual Gift Card")

 //tocontain
  await expect(page.locator("//a[.='$25 Virtual Gift Card']")).
 toContainText("Virtual Gift Card")

 //tohaveScreenshot
 await expect(page).toHaveScreenshot("demo.png")
})

test("non-RetryingAssertion",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/")
  let urlofapp= page.url()
  expect(urlofapp).toBe("https://demowebshop.tricentis.com/")

  let titleofapp= await page.title()
  expect(titleofapp).toBe("Demo Web Shop")

  let text=await page.locator("//a[.='$25 Virtual Gift Card']").textContent()
  expect(text).toBe("$25 Virtual Gift Card")

  expect(urlofapp).toContain("demowebshop")

  expect(urlofapp).toMatch(/demowebshop/)

 let count= await page.locator("//a").count()
 expect(count).toBeGreaterThan(10)
  
 let name=10
 expect(name).toBeTruthy()

 let status
 expect(status).toBeUndefined()
})

test("negative assertion",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/")
   //tohaveurl
   await expect(page).not.toHaveURL("https://demowebshop.tricentis.com/")
   //tohavetitle
   await expect(page).not.toHaveTitle("instagram")

   let urlofapp= page.url()
   expect(urlofapp).not.toContain("insta")
   expect(urlofapp).not.toMatch(/insta/)
})
test.only("soft assertion",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/")
   //tohaveurl
   await expect.soft(page,'expected url is not matching with actual url so my assertion got fail').toHaveURL("https://excalidraw.com/")
   //tohavetitle
   await expect.soft(page).toHaveTitle("instagram")

   let urlofapp= page.url()
   expect.soft(urlofapp,'this url is not containing insta word').toContain("insta")
   expect.soft(urlofapp).toMatch(/insta/)
})