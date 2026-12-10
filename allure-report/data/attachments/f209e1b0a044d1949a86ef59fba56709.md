# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim\pimsecondcase.spec.ts >> pim end to end
- Location: tests\pim\pimsecondcase.spec.ts:17:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//div[normalize-space(text())=\'Janet780\']')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//div[normalize-space(text())=\'Janet780\']') with timeout 5000ms
  - waiting for locator('//div[normalize-space(text())=\'Janet780\']')

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "PIM" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: manda user
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: Configuration 
      - listitem:
        - link "Employee List":
          - /url: "#"
      - listitem:
        - link "Add Employee":
          - /url: "#"
      - listitem:
        - link "Reports":
          - /url: "#"
      - button ""
- heading "Employee Information" [level=5]
- button ""
- separator
- text: Employee Name
- textbox "Type for hints...": jo1
- text: Employee Id
- textbox
- text: Employment Status -- Select --  Include Current Employees Only  Supervisor Name
- textbox "Type for hints..."
- text: Job Title -- Select --  Sub Unit -- Select -- 
- separator
- button "Reset"
- button "Search"
- button " Add"
- separator
- text: (1) Record Found
- table:
  - rowgroup:
    - row " Id  First (& Middle) Name  Last Name  Job Title  Employment Status  Sub Unit  Supervisor  Actions":
      - columnheader "":
        - checkbox ""
        - text: 
      - columnheader "Id "
      - columnheader "First (& Middle) Name "
      - columnheader "Last Name "
      - columnheader "Job Title "
      - columnheader "Employment Status "
      - columnheader "Sub Unit "
      - columnheader "Supervisor "
      - columnheader "Actions"
  - rowgroup:
    - row " 0376 Jane780 jo1  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0376"
      - cell "Jane780"
      - cell "jo1"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  5   | import DashboardPage from "../../pages/dashboardpage"
  6   | import PimPage from "../../pages/pimpage"
  7   | import addEmployeeDetailsPage from "../../pages/addEmployeedetailspage"
  8   | import ViewEmployeeListPage from "../../pages/viewEmployeelistpage"
  9   | import Logout from "../../pages/logoutpage"
  10  | import PersonalDetailsPage from "../../pages/personaldetailspage"
  11  | 
  12  | import employeedetails from "../../testdata/employeedetails.json"
  13  | import dotenv from "dotenv"
  14  | 
  15  | dotenv.config({override:true})
  16  | 
  17  | test("pim end to end",async({page})=>{
  18  |     
  19  |     let lp= new LoginPage(page)
  20  |     let dsp=new DashboardPage(page)
  21  |     let pmp=new PimPage(page)
  22  |     let addempd=new addEmployeeDetailsPage(page)
  23  |     let veiwempd=new ViewEmployeeListPage(page)
  24  |     let logout=new Logout(page)
  25  |     let persnd=new PersonalDetailsPage(page)
  26  | 
  27  | // Open https://opensource-demo.orangehrmlive.com/
  28  | // Enter Admin / admin123 and click Login
  29  |  await lp.loginmethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)
  30  | // Verify the Dashboard page opens
  31  | await expect(page).toHaveURL(employeedetails.dashboardAssertURL)
  32  | // Click PIM in the left menu
  33  | await dsp.pim.click()
  34  | // Verify the Employee List page opens
  35  | await expect(page).toHaveURL(employeedetails.employeeListAssert)
  36  | // Click Add
  37  | await pmp.addBtn.click()
  38  | await page.waitForTimeout(1000)
  39  | // Enter First Name (Jane) and Last Name (Tester with a unique number)
  40  | // Click Save
  41  | let randomnumber = Math.floor(Math.random() * 1000)
  42  | 
  43  | let firstnamerandom = employeedetails.firstnamejane + randomnumber
  44  | await addempd.firstname.fill(firstnamerandom)
  45  | await addempd.lastname.fill(employeedetails.lastnameunique)
  46  | await addempd.saveBtn.click()
  47  | // Verify the Personal Details page opens
  48  | //await expect(page).toHaveURL(employeedetails.personalDetailsAssert)
  49  | await page.waitForTimeout(2000)
  50  | let pageurl=page.url()
  51  | console.log(pageurl)
  52  | if(pageurl.includes("viewPersonalDetails")){
  53  |     console.log("we are in viewPersonalDetails page")
  54  | }else{
  55  |      console.log("we are not in viewPersonalDetails page")
  56  | }
  57  | // Click PIM
  58  | await dsp.pim.click()
  59  | await page.waitForTimeout(2000)
  60  | // Verify the Employee List page opens
  61  | await expect(page).toHaveURL(employeedetails.employeeListAssert)
  62  | console.log(page.url())
  63  | // Type the last name in the Employee Name field and click Search
  64  | await page.waitForTimeout(1000)
  65  | await veiwempd.firstnamehint.fill(employeedetails.lastnameunique)
  66  | await veiwempd.searcBtn.click()
  67  | // Verify the employee appears in the table
  68  | await page.waitForTimeout(2000)
  69  | 
  70  | let actualtablefirstname = await page.locator(
  71  |         `//div[normalize-space(text())='${firstnamerandom}']`).innerText()
  72  | 
  73  | 
  74  | await expect(actualtablefirstname).toContain(firstnamerandom)
  75  | // Click the edit (pencil) icon on that row
  76  | await veiwempd.pencilIcon.click()
  77  | // Verify the Personal Details page opens and finishes loading
  78  | await expect(persnd.persnldetailsTxt).toHaveText(employeedetails.PersonalDetailspage)
  79  | // Change the First Name (Jane to Janet) and click Save
  80  | let updateName = employeedetails.updatefirstname + randomnumber
  81  | await persnd.empName.fill(updateName)
  82  | await persnd.saveBtn.click()
  83  | // Click PIM
  84  | await dsp.pim.click()
  85  | await page.waitForTimeout(2000)
  86  | // Verify the Employee List page opens
  87  | await expect(page).toHaveURL(employeedetails.employeeListAssert)
  88  | // Type the last name in the Employee Name field and click Search
  89  | await page.waitForTimeout(1000)
  90  | await veiwempd.firstnamehint.fill(employeedetails.lastnameunique)
  91  | await veiwempd.searcBtn.click()
  92  | // Verify the employee shows the updated First Name (Janet)
  93  | //await page.waitForTimeout(2000)
  94  | //await page.waitForSelector(`//div[normalize-space(text())='${updateName}']`)
  95  | /*let updatedtablefirstname = await page.locator(
  96  |         `//div[normalize-space(text())='${updateName}']`).innerText()
  97  | 
  98  | 
  99  | await expect(updatedtablefirstname).toContain(updateName) */
  100 | 
  101 | let updatedNameLocator = page.locator(
  102 |     `//div[normalize-space(text())='${updateName}']`
  103 | )
  104 | 
> 105 | await expect(updatedNameLocator).toBeVisible()
      |                                  ^ Error: expect(locator).toBeVisible() failed
  106 | await expect(updatedNameLocator).toHaveText(updateName)
  107 | // Click the trash icon on that row
  108 | await veiwempd.trashBtn.click()
  109 | // Click Yes, Delete
  110 | await veiwempd.DelBtn.click()
  111 | // Click the user dropdown and select Logout
  112 | await logout.logoutmethod()
  113 | })
```