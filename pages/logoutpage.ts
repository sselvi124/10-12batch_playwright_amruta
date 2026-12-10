import {Locator, Page, test} from "@playwright/test"
import dotenv from "dotenv"
dotenv.config({override:true})
class LogoutPage{
    page:Page;
    userdropdown:Locator
    logout:Locator

    constructor(page:Page){
        this.page=page
        this.userdropdown=page.locator("//span[@class='oxd-userdropdown-tab']")
        this.logout=page.locator("//a[text()='Logout']")
    }

    async logoutmethod(){
       await this.userdropdown.click()
       await this.logout.click()
    }
}
export default LogoutPage
