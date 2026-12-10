import {test} from "@playwright/test"
test("standard dropdown",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")

let country= page.locator("#select3")
await country.selectOption({value:'India'})

let state=page.locator("#select5")
await state.selectOption({label:'Kerala'})

let city= page.locator("//label[text()='City']/..//select")
await city.selectOption({index:1})

let alloption=await country.allTextContents()
console.log(alloption)

let selectedoption=await country.inputValue()
console.log(selectedoption)

 let anyoption =await page.locator("#select3 option[value='Germany']").textContent()
console.log(anyoption)
})

test("multi-select dropdown",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
//by value 
let mutiselect=page.locator("#select-multiple-native")
mutiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
                         {value:'Mens Casual Premium Slim Fit T-Shirts '},
                         {value:'Mens Cotton Jacket'}
])
//by label
mutiselect.selectOption([{label:'Fjallraven - Foldsac...'},
                         {label:'Mens Casual Premium ...'},
                         {label:'Mens Cotton Jacket...'}
])
//by index
// mutiselect.selectOption([{index:0},
//                          {index:1},
//                          {index:2}
// ])
await page.waitForTimeout(2000)
//deselect 
// mutiselect.selectOption([{label:'Fjallraven - Foldsac...'}
// ])
await mutiselect.selectOption([])
})

test("custom dropdown",async({page})=>{
await page.goto("https://demoqa.com/select-menu")
await page.locator("#selectOne").click()
await page.locator("//div[text()='Mr.']").click()
await page.waitForTimeout(2000)
})


test.only("autosuggestion dropdown",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("#twotabsearchtextbox").fill("shoes")
let allsug=await page.locator("//div[@role='row']").all()
for(let sug of allsug){
    let text=await sug.textContent()
    if(text?.includes(" for woman"))
       await sug.click()
    break;
}
})