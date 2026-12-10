// Test Case Name: Add, verify and delete a Leave Type in Leave
import {expect, test} from "@playwright/test"
import LoginPage from "../../pages/loginpage"
import DashboardPage from "../../pages/dashboardpage"
import PimPage from "../../pages/pimpage"
import addEmployeeDetailsPage from "../../pages/addEmployeedetailspage"
import ViewEmployeeListPage from "../../pages/viewEmployeelistpage"
import Logout from "../../pages/logoutpage"
import LeavePage from "../../pages/leavepage"

import employeedetails from "../../testdata/employeedetails.json"
import dotenv from "dotenv"

dotenv.config({override:true})

test("pim end to end",async({page})=>{
    
    let lp= new LoginPage(page)
    let dsp=new DashboardPage(page)
    let leavep=new LeavePage(page)
    let logout=new Logout(page)

// Open https://opensource-demo.orangehrmlive.com/
// Enter Admin / admin123 and click Login
  await lp.loginmethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)

// Verify the Dashboard page opens
await expect(page).toHaveURL(employeedetails.dashboardAssertURL)
// Click Leave in the left menu
await dsp.leave.click()
// Click Configure, then select Leave Types
await leavep.configuredrpdwn.click()
await leavep.leaveTypes.click()
// Verify the Leave Types list opens
await expect(page).toHaveURL(employeedetails.leaveTypeListAssert)
// Click Add
await leavep.addBtn.click()
// Enter a unique Name (for example Study Leave 1234) and click Save
 let randomnumber = Math.floor(Math.random() * 1000)

//let uniqueleavename = employeedetails.adduniqueleavename+ randomnumber
let uniqueleavename = employeedetails.adduniqueleavename
await leavep.namefield.fill(uniqueleavename)
await leavep.savebtn.click()
// Verify the new leave type appears in the list
await page.waitForTimeout(2000)
let tablenametext=await leavep.tablename.innerText()
await expect(tablenametext).toContain(uniqueleavename)

// Click the trash icon on that row
await leavep.trashIcon.click()
// Click Yes, Delete
await page.waitForTimeout(2000)
await leavep.delbtn.click()
// Verify the leave type no longer appears in the list
let alljob=await page.locator("//div[@data-v-6c07a142]").allInnerTexts()
// for(let a=0;a<alljob.length;a++){
//    await expect(alljob[a]).toContain(employeedetails.adduniqueleavename)
// }

/*After deleting, verify it is exist
let alljob = await page.locator("//div[@data-v-6c07a142]").allInnerTexts()
let result = alljob.some(a => a.includes(uniqueleavename))
expect(result).toBeTruthy()*/

//After deleting, verify it doesn't exist
//let alljob = await page.locator("//div[@data-v-6c07a142]").allInnerTexts()
let result = alljob.some(a => a.includes(uniqueleavename))
expect(result).toBeFalsy()
//Click the user dropdown and select Logout 
await logout.logoutmethod
})