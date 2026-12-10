import {expect, test} from "@playwright/test"
import fs from "fs"

 //const jsonpath="testdata/singlesetData.json"//-->single set 

const jsonpath="testdata/multipleData.json" //-->multiple set of data

 //const jsonpath="testdata/ValidAndInvalidData.json" //-->validandinvalid set 
 let data=JSON.parse(fs.readFileSync(jsonpath,'utf-8'))

test("Single data",async({})=>{
   console.log(data.url)
   console.log(data.username)
   console.log(data.password)
})

test.describe("multiple data", () => {
  for (const d of data) {
    test(`multiple data ${d.id}`, async ({ }) => {
      console.log(d.url)
      console.log(d.username)
      console.log(d.password)
    })
  }
})
 
  test("Saucedemo Login with single data",async({page})=>{
  await page.goto(data.url)
  await page.fill("#user-name", data.username)
  await page.fill("#password", data.password)
  await page.click("#login-button")
  await expect(page).toHaveURL(data.expected)
})

test.describe("Saucedemo login with multiple data", () => {
  for (const {id, url, username, password ,expected} of data) {
    test(`Login with ${id}`, async ({ page }) => {
      await page.goto(url)
      // Fill login form
      await page.locator("#user-name").fill(username)
      await page.locator("#password").fill(password)
      await page.locator("#login-button").click()
      await expect(page).toHaveURL(expected)
    })
  }
})

/*test.describe("Saucedemo login with valid and invalid data", () => {

  // ---------- VALID DATA ----------
  for (const  { url, username, password } of data.valid) {
    test(`Valid login - ${username}`, async ({ page }) => {
      await page.goto(url)
      await page.locator("#user-name").fill(username)
      await page.locator("#password").fill(password)
      await page.locator("#login-button").click()
      await expect(page).toHaveURL(/inventory/)
    })
  }

  // ---------- INVALID DATA ----------
  for (const { url, username, password } of data.invalid) {
     
    test(`Invalid login - ${username}`, async ({ page }) => {
      await page.goto(url)
      await page.locator("#user-name").fill(username)
      await page.locator("#password").fill(password)
      await page.locator("#login-button").click()
      await expect(page.locator('[data-test="error"]')).toBeVisible()
    })
  }
})
*/