import {Locator, Page, test} from "@playwright/test"
import dotenv from "dotenv"
dotenv.config({override:true})
class LoginPage{
    page:Page;
    usernameCB:Locator;
    passwordCB:Locator;
    loginBtn:Locator;

    constructor(page:Page){
        this.page=page
        this.usernameCB=page.locator("//input[@name='username']")
        this.passwordCB=page.locator("//input[@type='password']")
        this.loginBtn=page.locator("//button[@type='submit']")
    }

    async loginmethod(url:string,username:string,password:string){
        await this.page.goto(process.env.URL!)
        await this.usernameCB.fill(process.env.USERNAME!)
        await this.passwordCB.fill(process.env.PASSWORD!)
        await this.loginBtn.click()     
    }

}

export default LoginPage;