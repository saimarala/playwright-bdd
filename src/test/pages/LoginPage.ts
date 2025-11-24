import { Page ,Locator} from "playwright";



export class LoginPage {

    //  private readonly page: Page;
    private readonly loginLink: Locator;
    private readonly userNameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

  constructor(private page: Page) {
    this.page = page;
     this.loginLink = this.page.locator("#login2");
    this.userNameInput = this.page.locator("#loginusername");
  this.passwordInput= this.page.locator("#loginpassword");
  this.loginButton = this.page.getByRole('button', { name: 'Log in' });
  }

  

  async login(user: string, pass: string) {
     await this.loginLink.click();
    await this.userNameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}
