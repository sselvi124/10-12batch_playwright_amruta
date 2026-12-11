# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin\admin.spec.ts >> pim end to end
- Location: tests\admin\admin.spec.ts:16:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f4e3]:
  - generic:
    - complementary [ref=f4e4]:
      - navigation "Sidepanel" [ref=f4e5]:
        - generic [ref=f4e6]:
          - link [ref=f4e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=f4e9]
          - text: 
        - generic [ref=f4e10]:
          - generic [ref=f4e11]:
            - generic [ref=f4e12]:
              - textbox "Search" [ref=f4e15]
              - button "" [ref=f4e16] [cursor=pointer]
            - separator [ref=f4e18]
          - list [ref=f4e19]:
            - listitem [ref=f4e20]:
              - link "Admin" [ref=f4e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=f4e25]:
              - link "PIM" [ref=f4e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=f4e41]:
              - link "Leave" [ref=f4e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=f4e46]:
              - link "Time" [ref=f4e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=f4e54]:
              - link "Recruitment" [ref=f4e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=f4e62]:
              - link "My Info" [ref=f4e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=f4e70]:
              - link "Performance" [ref=f4e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=f4e80]:
              - link "Dashboard" [ref=f4e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
            - listitem [ref=f4e85]:
              - link "Directory" [ref=f4e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=f4e90]:
              - link "Maintenance" [ref=f4e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=f4e96]:
              - link "Claim" [ref=f4e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=f4e105]:
              - link "Buzz" [ref=f4e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=f4e110]:
      - generic [ref=f4e111]:
        - generic [ref=f4e112]:
          - text: 
          - heading "Admin" [level=6] [ref=f4e114]
        - link [ref=f4e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=f4e117] [cursor=pointer]
        - list [ref=f4e123]:
          - listitem [ref=f4e124]:
            - generic [ref=f4e125] [cursor=pointer]:
              - img "profile picture" [ref=f4e126]
              - paragraph [ref=f4e127]: manda user
              - generic [ref=f4e128]: 
      - navigation "Topbar Menu" [ref=f4e130]:
        - list [ref=f4e131]:
          - listitem [ref=f4e132] [cursor=pointer]:
            - generic [ref=f4e133]:
              - text: User Management
              - generic [ref=f4e134]: 
          - listitem [ref=f4e135] [cursor=pointer]:
            - generic [ref=f4e136]:
              - text: Job
              - generic [ref=f4e137]: 
          - listitem [ref=f4e138] [cursor=pointer]:
            - generic [ref=f4e139]:
              - text: Organization
              - generic [ref=f4e140]: 
          - listitem [ref=f4e141] [cursor=pointer]:
            - generic [ref=f4e142]:
              - text: Qualifications
              - generic [ref=f4e143]: 
          - listitem [ref=f4e144] [cursor=pointer]:
            - link "Nationalities" [ref=f4e145]:
              - /url: "#"
          - listitem [ref=f4e146] [cursor=pointer]:
            - link "Corporate Branding" [ref=f4e147]:
              - /url: "#"
          - listitem [ref=f4e148] [cursor=pointer]:
            - generic [ref=f4e149]:
              - text: Configuration
              - generic [ref=f4e150]: 
          - button "" [ref=f4e152] [cursor=pointer]
  - generic [ref=f4e154]:
    - generic [ref=f4e157]:
      - heading "Add Job Title" [level=6] [ref=f4e158]
      - separator [ref=f4e159]
      - generic [ref=f4e160]:
        - generic [ref=f4e162]:
          - generic [ref=f4e163]: Job Title*
          - textbox [ref=f4e166]: QA Engineer2
        - generic [ref=f4e168]:
          - generic [ref=f4e169]: Job Description
          - textbox "Type description here" [ref=f4e172]
        - generic [ref=f4e173]:
          - generic [ref=f4e174]:
            - generic [ref=f4e175]: Job Specification
            - generic [ref=f4e177]:
              - button "Choose File"
              - generic [ref=f4e178]:
                - generic [ref=f4e179] [cursor=pointer]: Browse
                - generic [ref=f4e180]: No file chosen
                - generic [ref=f4e181] [cursor=pointer]: 
          - paragraph [ref=f4e182]: Accepts up to 1MB
        - generic [ref=f4e184]:
          - generic [ref=f4e185]:
            - generic [ref=f4e186]: 
            - generic [ref=f4e187]: Note
          - textbox "Add note" [ref=f4e189]
        - separator [ref=f4e190]
        - generic [ref=f4e191]:
          - paragraph [ref=f4e192]: "* Required"
          - button "Cancel" [ref=f4e193] [cursor=pointer]
          - button "Save" [active] [ref=f4e194] [cursor=pointer]
    - generic [ref=f4e195]:
      - paragraph [ref=f4e196]: OrangeHRM OS 5.9.1
      - paragraph [ref=f4e197]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=f4e198] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
  1  | // Test Case Name: Add, verify and delete a Job Title in Admin
  2  | import {expect, test} from "@playwright/test"
  3  | import LoginPage from "../../pages/loginpage"
  4  | import DashboardPage from "../../pages/dashboardpage"
  5  | import PimPage from "../../pages/pimpage"
  6  | import addEmployeeDetailsPage from "../../pages/addEmployeedetailspage"
  7  | import ViewEmployeeListPage from "../../pages/viewEmployeelistpage"
  8  | import Logout from "../../pages/logoutpage"
  9  | import adminPage from "../../pages/adminpage"
  10 | 
  11 | import employeedetails from "../../testdata/employeedetails.json"
  12 | import dotenv from "dotenv"
  13 | 
  14 | dotenv.config({override:true})
  15 | 
  16 | test("pim end to end",async({page})=>{
  17 |     
  18 |     let lp= new LoginPage(page)
  19 |     let dsp=new DashboardPage(page)
  20 |     let admp=new adminPage(page)
  21 |      let logout=new Logout(page)
  22 | 
  23 | 
  24 | // Open https://opensource-demo.orangehrmlive.com/
  25 | // Enter Admin / admin123 and click Login
  26 |   await lp.loginmethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)
  27 | 
  28 | // Verify the Dashboard page opens
  29 | await expect(page).toHaveURL(employeedetails.dashboardAssertURL)
  30 | // Click Admin in the left menu
  31 | await dsp.admin.click()
  32 | // Click Job, then select Job Titles
  33 | await page.waitForTimeout(2000)
  34 | await admp.jobdrpdwn.click()
  35 | await admp.jobtitles.click()
  36 | await page.waitForTimeout(2000)
  37 | // Verify the Job Titles list opens
  38 | await expect(page).toHaveURL(employeedetails.viewjobtitlelist)
  39 | // Click Add
  40 | await admp.addBtn.click()
  41 | await page.waitForTimeout(2000)
  42 | // Enter a unique Job Title (for example QA Engineer 1234) and click Save
  43 | await admp.jobtitlefield.fill(employeedetails.jobtitle)
  44 | await admp.savebtn.click()
> 45 | await page.waitForTimeout(2000)
     |            ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  46 | // Verify the new job title appears in the list
  47 | let tabljobtitle=await admp.tablejobtitle.innerText()
  48 | await expect(tabljobtitle).toBe(employeedetails.jobtitle)
  49 | // Click the trash icon on that row
  50 | await admp.trashIcon.click()
  51 | await page.waitForTimeout(2000)
  52 | // Click Yes, Delete
  53 | await admp.delbtn.click()
  54 | // Click the user dropdown and select Logout
  55 | await logout.logoutmethod  
  56 | })
```