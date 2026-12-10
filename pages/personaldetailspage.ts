import {Locator, Page, test} from "@playwright/test"
import employeedetails from "../testdata/employeedetails.json"
class PersonalDetailsPage{
    page:Page
    persnldetailsTxt:Locator
    empName:Locator
    saveBtn:Locator

    constructor(page:Page){
        this.page=page
        this.persnldetailsTxt=page.locator("//h6[text()='Personal Details']")
        this.empName=page.locator("//input[@name='firstName']")
        this.saveBtn=page.locator("(//button[@type='submit'])[1]")
    }

}
export default PersonalDetailsPage
