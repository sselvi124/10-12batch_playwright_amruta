  import {test} from "@playwright/test"
import employeedetails from "../../testdata/employeedetails.json"
  
  test("detail",async({page})=>{
     await  page.goto("https://opensource-demo.orangehrmlive.com/")
    await page.locator("//input[@name='username']").fill("Admin")
     await page.locator("//input[@name='password']").fill("admin123")
     await page.locator("//button[@type='submit']").click()
     await page.locator("//span[text()='PIM']").click()
     let randomnumber = Math.floor(Math.random() * 1000)

let firstname = employeedetails.firstname + randomnumber

// While creating employee
await page.locator("//input[@name='firstName']").fill(firstname)

// While searching employee
let name = await page.locator(
    `//div[normalize-space(text())='${firstname}']`
).innerText()

console.log(name)
   
      

        })