const { LoginPage } = require('./login.page');
const fs = require('node:fs/promises');
const path = require('node:path');

async function saveAuthState(page, {
  loginUrl,
  username,
  password,
  savePath = 'playwright/.auth/user.json',
  expectedUrlPattern = '**/dashboard',
  selectors,
}) {
  const loginPage = new LoginPage(page, selectors);
  await loginPage.goto(loginUrl);
  await loginPage.login(username, password);
  await page.waitForURL(expectedUrlPattern);

  await fs.mkdir(path.dirname(path.resolve(savePath)), { recursive: true });
  await page.context().storageState({ path: savePath });
}

module.exports = { saveAuthState };