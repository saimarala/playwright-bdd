import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { CustomWorld } from "../support/world";

import { HomePage } from "../pages/HomePage";
Given("I launch the application", async function (this: CustomWorld) {
  await this.page.goto("https://www.demoblaze.com/index.html");
});

When(
  "I login with {string} and {string}",
  async function (this: CustomWorld, user: string, pass: string) {
    const login = new LoginPage(this.page);
    await login.login(user, pass);
  }
);

Then("I should see the dashboard", async function (this: CustomWorld) {
  const home = new HomePage(this.page);
  expect(await home.homeLinkPage()).toBe(true);
});
