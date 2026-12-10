const { LoginPage } = require('./login.page');

/**
 * simpan session/cookies
 */
async function saveAuthState(page, { loginUrl, username, password, savePath = 'playwright/.auth/user.json', expectedUrlPattern = '**/dashboard' }) {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto(loginUrl);
  await loginPage.login(username, password);
  
  // redirect ke dashboard
  await page.waitForURL(expectedUrlPattern);

  // Simpan state/cookie ke file JSON
  await page.context().storageState({ path: savePath });
}

module.exports = { saveAuthState };