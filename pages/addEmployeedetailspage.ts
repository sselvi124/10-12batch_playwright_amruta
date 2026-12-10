import { Locator, Page } from "@playwright/test";
import employeedetails from "../testdata/employeedetails.json"
//Add Employee in PIM
class AddEmployeeDetailsPage{
    page:Page;
    firstname:Locator;
    lastname:Locator
    saveBtn:Locator;
    EmpId:Locator;
    constructor(page:Page){
        this.page=page;
        this.firstname=page.locator("//input[@name='firstName']")
        this.lastname=page.locator("//input[@name='lastName']")
        this.saveBtn=page.locator("//button[@type='submit']")
        this.EmpId=page.locator("//label[text()='Employee Id']/../following-sibling::div")

    }
    
    async addEmployeeMethod(fname:string,lname:string){
        this.firstname.fill(fname)
        this.lastname.fill(lname)
        this.saveBtn.click()
    }
}
export default  AddEmployeeDetailsPage;