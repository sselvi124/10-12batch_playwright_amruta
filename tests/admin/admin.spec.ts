// Test Case Name: Add, verify and delete a Job Title in Admin
import {expect, test} from "@playwright/test"
import LoginPage from "../../pages/loginpage"
import DashboardPage from "../../pages/dashboardpage"
import PimPage from "../../pages/pimpage"
import addEmployeeDetailsPage from "../../pages/addEmployeedetailspage"
import ViewEmployeeListPage from "../../pages/viewEmployeelistpage"
import Logout from "../../pages/logoutpage"
import adminPage from "../../pages/adminpage"

import employeedetails from "../../testdata/employeedetails.json"
import dotenv from "dotenv"

dotenv.config({override:true})

test("pim end to end",async({page})=>{
    
    let lp= new LoginPage(page)
    let dsp=new DashboardPage(page)
    let admp=new adminPage(page)
     let logout=new Logout(page)


// Open https://opensource-demo.orangehrmlive.com/
// Enter Admin / admin123 and click Login
  await lp.loginmethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)

// Verify the Dashboard page opens
await expect(page).toHaveURL(employeedetails.dashboardAssertURL)
// Click Admin in the left menu
await dsp.admin.click()
// Click Job, then select Job Titles
await page.waitForTimeout(2000)
await admp.jobdrpdwn.click()
await admp.jobtitles.click()
await page.waitForTimeout(2000)
// Verify the Job Titles list opens
await expect(page).toHaveURL(employeedetails.viewjobtitlelist)
// Click Add
await admp.addBtn.click()
await page.waitForTimeout(2000)
// Enter a unique Job Title (for example QA Engineer 1234) and click Save
await admp.jobtitlefield.fill(employeedetails.jobtitle)
await admp.savebtn.click()
await page.waitForTimeout(2000)
// Verify the new job title appears in the list
let tabljobtitle=await admp.tablejobtitle.innerText()
await expect(tabljobtitle).toBe(employeedetails.jobtitle)
// Click the trash icon on that row
await admp.trashIcon.click()
await page.waitForTimeout(2000)
// Click Yes, Delete
await admp.delbtn.click()
// Click the user dropdown and select Logout
await logout.logoutmethod  
})