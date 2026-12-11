
import {Page,Locator} from "@playwright/test"
class LoginPage{
     page:Page;
     username:Locator;
     password:Locator;
     loginbutton:Locator;
     constructor(page:Page){
    this.page=page
    this.username= page.locator("#user-name")
    this.password= page.locator("#password")
    this.loginbutton= page.locator("#login-button")
     }

    }
    export default LoginPage