import {test,expect} from "@playwright/test"
test("verify the title of application",async({page})=>{
   await page.goto("https://www.instagram.com/")
   await expect(page).toHaveTitle("Instagram")
   let titleofpage:string=await page.title();
   console.log(titleofpage);
   //url
})

