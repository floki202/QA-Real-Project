// @ts-check
import { test, expect } from '@playwright/test';

test('LOGIN_001 - Login with valid credentials', async ({ page }) => {

  // Step 1: Open the login page
  await page.goto('https://www.saucedemo.com/');

  // Step 2: Enter a valid username
  await page.locator('#user-name').fill('standard_user');

  // Step 3: Enter a valid password
  await page.locator('#password').fill('secret_sauce');

  // Step 4: Click the Login button
  await page.locator('#login-button').click();

  // Expected Result: User is redirected to the inventory page
  await expect(page).toHaveURL(/inventory\.html/);

});