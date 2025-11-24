import { Page ,Locator} from "playwright";



export class HomePage {

    //  private readonly page: Page;
    private readonly homeLink: Locator;

  constructor(private page: Page) {
    this.page = page;
     this.homeLink = this.page.locator("#nava");
    
  }

async homeLinkPage(): Promise<boolean> {
  return await this.homeLink.isVisible();
}

}
