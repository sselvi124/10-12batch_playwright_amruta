import { Locator, Page } from "@playwright/test";
import employeedetails from "../testdata/employeedetails.json"
//Add Employee in PIM
class LeavePage{
    page:Page;
    configuredrpdwn:Locator
    leaveTypes:Locator
    addBtn:Locator
    namefield:Locator
    savebtn:Locator
    tablename:Locator
    trashIcon:Locator
    delbtn:Locator
    
    constructor(page:Page){
        this.page=page;
        this.configuredrpdwn=page.locator("//span[normalize-space(text())='Configure']")
        this.leaveTypes=page.locator("//a[text()='Leave Types']")
        this.addBtn=page.locator("//i[@class='oxd-icon bi-plus oxd-button-icon']")
        this.namefield=page.locator("//label[text()='Name']/../../div[2]/input")
        this.savebtn=page.locator("//button[@type='submit']")
    //    this.tablename=page.locator("//div[text()='Study Leave 1']")
        this.tablename=page.locator(`//div[text()='${employeedetails.adduniqueleavename}']`)
        this.trashIcon=page.locator(`//div[text()='${employeedetails.adduniqueleavename}']/../../descendant::i[@class='oxd-icon bi-trash']`)
        this.delbtn=page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--label-danger orangehrm-button-margin']")

    }

}

export default LeavePage