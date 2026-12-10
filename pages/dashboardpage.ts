import {Locator, Page, test} from "@playwright/test"

class DashboardPage{
    page:Page;
    pim:Locator
    leave:Locator
    admin:Locator
    constructor(page:Page){
        this.page=page;
        this.pim=page.locator("//span[text()='PIM']")
        this.leave=page.locator("//span[text()='Leave']")
        this.admin=page.locator("//span[text()='Admin']")
    }
}
export default DashboardPage;