class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {{ username?: string, password?: string, submit?: string }} [selectors]
   */
  constructor(page, selectors = {}) {
    this.page = page;
    this.usernameInput = page.locator(selectors.username ?? 'input[name="username"]');
    this.passwordInput = page.locator(selectors.password ?? 'input[name="password"]');
    this.submitButton = page.locator(selectors.submit ?? 'button[type="submit"]');
  }

  async goto(loginUrl) {
    await this.page.goto(loginUrl);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}

module.exports = { LoginPage };