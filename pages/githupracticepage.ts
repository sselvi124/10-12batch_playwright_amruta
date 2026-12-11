import {Locator, Page, test} from "@playwright/test"
class GitPracticePage{
    page:Page;
    addBtn:Locator;
    gitpract:Locator
     usernameCB:Locator;
    passwordCB:Locator;
    loginBtn:Locator;

    constructor(page:Page){
        this.page=page;
        this.addBtn=page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--secondary']")
        this.gitpract=page.locator("//div[text()='Swag Labs']")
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
export default GitPracticePage;