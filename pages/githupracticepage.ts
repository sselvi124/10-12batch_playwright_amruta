import {Locator, Page, test} from "@playwright/test"
class GitPracticePage{
    page:Page;
    addBtn:Locator;
    gitpract:Locator
    constructor(page:Page){
        this.page=page;
        this.addBtn=page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--secondary']")
        this.gitpract=page.locator("//div[text()='Swag Labs']")
    }

}
export default GitPracticePage;