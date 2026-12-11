
import {Page,Locator} from "@playwright/test"
class LoginPage{
     page:Page;
     username:Locator;
     password:Locator;
     loginbutton:Locator;
     assertion:Locator;
     constructor(page:Page){
    this.page=page
    this.username= page.locator("#user-name")
    this.password= page.locator("#password")
    this.loginbutton= page.locator("#login-button")
    this.assertion=page.locator("//div[text()='Swag Labs']")
     }

    }
    export default LoginPage