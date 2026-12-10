
// Test Case Name: login, Add, search, edit and delete an employee in PIM
import {expect, test} from "@playwright/test"
import LoginPage from "../../pages/loginpage"
import DashboardPage from "../../pages/dashboardpage"
import PimPage from "../../pages/pimpage"
import addEmployeeDetailsPage from "../../pages/addEmployeedetailspage"
import ViewEmployeeListPage from "../../pages/viewEmployeelistpage"
import Logout from "../../pages/logoutpage"
import PersonalDetailsPage from "../../pages/personaldetailspage"

import employeedetails from "../../testdata/employeedetails.json"
import dotenv from "dotenv"

dotenv.config({override:true})

test("pim end to end",async({page})=>{
    
    let lp= new LoginPage(page)
    let dsp=new DashboardPage(page)
    let pmp=new PimPage(page)
    let addempd=new addEmployeeDetailsPage(page)
    let veiwempd=new ViewEmployeeListPage(page)
    let logout=new Logout(page)
    let persnd=new PersonalDetailsPage(page)

// Open https://opensource-demo.orangehrmlive.com/
// Enter Admin / admin123 and click Login
 await lp.loginmethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)
// Verify the Dashboard page opens
await expect(page).toHaveURL(employeedetails.dashboardAssertURL)
// Click PIM in the left menu
await dsp.pim.click()
// Verify the Employee List page opens
await expect(page).toHaveURL(employeedetails.employeeListAssert)
// Click Add
await pmp.addBtn.click()
await page.waitForTimeout(1000)
// Enter First Name (Jane) and Last Name (Tester with a unique number)
// Click Save
let randomnumber = Math.floor(Math.random() * 1000)

let firstnamerandom = employeedetails.firstnamejane + randomnumber
await addempd.firstname.fill(firstnamerandom)
await addempd.lastname.fill(employeedetails.lastnameunique)
await addempd.saveBtn.click()
// Verify the Personal Details page opens
//await expect(page).toHaveURL(employeedetails.personalDetailsAssert)
await page.waitForTimeout(2000)
let pageurl=page.url()
console.log(pageurl)
if(pageurl.includes("viewPersonalDetails")){
    console.log("we are in viewPersonalDetails page")
}else{
     console.log("we are not in viewPersonalDetails page")
}
// Click PIM
await dsp.pim.click()
await page.waitForTimeout(2000)
// Verify the Employee List page opens
await expect(page).toHaveURL(employeedetails.employeeListAssert)
console.log(page.url())
// Type the last name in the Employee Name field and click Search
await page.waitForTimeout(1000)
await veiwempd.firstnamehint.fill(employeedetails.lastnameunique)
await veiwempd.searcBtn.click()
// Verify the employee appears in the table
await page.waitForTimeout(2000)

let actualtablefirstname = await page.locator(
        `//div[normalize-space(text())='${firstnamerandom}']`).innerText()


await expect(actualtablefirstname).toContain(firstnamerandom)
// Click the edit (pencil) icon on that row
await veiwempd.pencilIcon.click()
// Verify the Personal Details page opens and finishes loading
await expect(persnd.persnldetailsTxt).toHaveText(employeedetails.PersonalDetailspage)
// Change the First Name (Jane to Janet) and click Save
let updateName = employeedetails.updatefirstname + randomnumber
await persnd.empName.fill(updateName)
await persnd.saveBtn.click()
// Click PIM
await dsp.pim.click()
await page.waitForTimeout(2000)
// Verify the Employee List page opens
await expect(page).toHaveURL(employeedetails.employeeListAssert)
// Type the last name in the Employee Name field and click Search
await page.waitForTimeout(1000)
await veiwempd.firstnamehint.fill(employeedetails.lastnameunique)
await veiwempd.searcBtn.click()
// Verify the employee shows the updated First Name (Janet)
//await page.waitForTimeout(2000)
//await page.waitForSelector(`//div[normalize-space(text())='${updateName}']`)
/*let updatedtablefirstname = await page.locator(
        `//div[normalize-space(text())='${updateName}']`).innerText()


await expect(updatedtablefirstname).toContain(updateName) */

let updatedNameLocator = page.locator(
    `//div[normalize-space(text())='${updateName}']`
)

await expect(updatedNameLocator).toBeVisible()
await expect(updatedNameLocator).toHaveText(updateName)
// Click the trash icon on that row
await veiwempd.trashBtn.click()
// Click Yes, Delete
await veiwempd.DelBtn.click()
// Click the user dropdown and select Logout
await logout.logoutmethod()
})