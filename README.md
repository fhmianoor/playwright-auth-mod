# playwright-auth-mod

Helper kecil untuk login menggunakan Playwright dan menyimpan browser storage state
(cookies serta local storage) agar bisa dipakai kembali di test berikutnya.

## Coba contoh yang tersedia

Butuh Node.js 20 atau lebih baru.

```powershell
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd run test:chromium
```

Test contoh berjalan tanpa koneksi internet. Test ini memakai halaman login tiruan
dan memverifikasi bahwa storage state berhasil disimpan.

Jalankan semua browser yang dikonfigurasi:

```powershell
npx.cmd playwright install
npm.cmd test
```

## Pakai di project sendiri

Pasang modul ini dari GitHub beserta Playwright Test di project:

```powershell
npm.cmd install --save-dev @playwright/test github:fhmianoor/playwright-auth-mod
npx.cmd playwright install chromium
```

Di file setup/auth test, panggil helper dengan `page` dan detail login:

```js
const { saveAuthState } = require('playwright-auth-mod');

await saveAuthState(page, {
  loginUrl: process.env.LOGIN_URL,
  username: process.env.TEST_USERNAME,
  password: process.env.TEST_PASSWORD,
  savePath: 'playwright/.auth/user.json',
  expectedUrlPattern: '**/dashboard',
  selectors: {
    username: 'input[name="email"]',
    password: 'input[name="password"]',
    submit: 'button[type="submit"]',
  },
});
```

`selectors` opsional. Jika tidak diberikan, helper memakai selector
`input[name="username"]`, `input[name="password"]`, dan `button[type="submit"]`.
`expectedUrlPattern` juga opsional dan default-nya `**/dashboard`.
Folder tujuan akan dibuat otomatis.

Untuk memakai state itu di test berikutnya, set `storageState` pada konfigurasi
Playwright:

```js
use: {
  storageState: 'playwright/.auth/user.json',
}
```

Jangan commit kredensial atau file auth state. `.env` dan `playwright/.auth/`
sudah diabaikan Git; sediakan nilai environment variable tersebut secara lokal
atau melalui secret manager CI.

## Perintah

- `npm.cmd test` — jalankan semua test dan browser dalam `playwright.config.js`.
- `npm.cmd run test:chromium` — jalankan test hanya di Chromium.
- `npm.cmd run test:headed` — jalankan browser dalam mode terlihat.
- `npm.cmd run report` — buka HTML report dari test terakhir.
