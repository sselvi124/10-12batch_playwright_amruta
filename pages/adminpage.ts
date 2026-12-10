import { Locator, Page } from "@playwright/test";
import employeedetails from "../testdata/employeedetails.json"
//Add Employee in PIM
class adminPage{
    page:Page;
    jobdrpdwn:Locator
    jobtitles:Locator
    addBtn:Locator
    jobtitlefield:Locator
    savebtn:Locator
    tablejobtitle:Locator
    trashIcon:Locator
    delbtn:Locator
    constructor(page:Page){
        this.page=page
        this.jobdrpdwn=page.locator("//span[normalize-space(text())='Job']")
        this.jobtitles=page.locator("//a[text()='Job Titles']")
        this.addBtn=page.locator("//i[@class='oxd-icon bi-plus oxd-button-icon']")
        this.jobtitlefield=page.locator("(//input[@class='oxd-input oxd-input--active'])[2]")
        this.savebtn=page.locator("//button[@type='submit']")
      //  this.tablejobtitle=page.locator("//div[normalize-space(text())='hi title']")
     //  let randomnumber = Math.floor(Math.random() * 1000)
      //  let jobtitle=employeedetails.jobtitle+randomnumber
       let jobTitle=employeedetails.jobtitle
      this.tablejobtitle=page.locator( `//div[normalize-space(text())='${jobTitle}']`)
    //  this.trashIcon=page.locator("//div[text()='hi']/../../descendant::i[@class='oxd-icon bi-trash']")
     this.trashIcon=page.locator(`//div[text()='${employeedetails.jobtitle}']/../../descendant::i[@class='oxd-icon bi-trash']`)
     this.delbtn=page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--label-danger orangehrm-button-margin']")
    }
}
export default adminPage