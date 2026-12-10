import {Locator, Page, test} from "@playwright/test"
import employeedetails from "../testdata/employeedetails.json"
class ViewEmployeeListPage{
    page:Page
    firstnamehint:Locator
    searcBtn:Locator
    tablefirstname:Locator
    trashBtn:Locator
    DelBtn:Locator
    pencilIcon:Locator
    constructor(page:Page){
        this.page=page
        this.firstnamehint=page.locator("//label[text()='Employee Name']/../following-sibling::div//input")
        this.searcBtn=page.locator("//button[normalize-space()='Search']")  
       //  this.searcBtn=page.locator("//button[normalize-space(.)='Search']")
       // "//button[normalize-space(text())='Search']" no need to specify text() here, can use dot or empty ()
        this.tablefirstname=page.locator("//div[normalize-space(text())='{ employeedetails.firstname}']")
        this.trashBtn=page.locator("//i[@class='oxd-icon bi-trash']")
        this.DelBtn=page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--label-danger orangehrm-button-margin']")
        this.pencilIcon=page.locator("//i[@class='oxd-icon bi-pencil-fill']")
    }
    
}
export default ViewEmployeeListPage;