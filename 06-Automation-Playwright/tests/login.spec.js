// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Login Feature - SauceDemo', () => {

  test('AUTO_LOGIN_001 - Open login page successfully', async ({ page }) => {
    // Step 1: Open login page
    await page.goto('https://www.saucedemo.com/');

    // Expected Result: Login page should be displayed
    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('AUTO_LOGIN_002 - Login with valid credentials', async ({ page }) => {
    // Step 1: Open login page
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter valid username
    await page.locator('#user-name').fill('standard_user');

    // Step 3: Enter valid password
    await page.locator('#password').fill('secret_sauce');

    // Step 4: Click login button
    await page.locator('#login-button').click();

    // Expected Result: User should be redirected to inventory page
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('AUTO_LOGIN_003 - Login with wrong password', async ({ page }) => {
    // Step 1: Open login page
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter valid username
    await page.locator('#user-name').fill('standard_user');

    // Step 3: Enter wrong password
    await page.locator('#password').fill('wrong_password');

    // Step 4: Click login button
    await page.locator('#login-button').click();

    // Expected Result: Error message should be displayed and user should stay on login page
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
    await expect(page).toHaveURL(/saucedemo.com/);
  });

  test('AUTO_LOGIN_004 - Login with empty username', async ({ page }) => {
    // Step 1: Open login page
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Leave username empty

    // Step 3: Enter password
    await page.locator('#password').fill('secret_sauce');

    // Step 4: Click login button
    await page.locator('#login-button').click();

    // Expected Result: Username required error should be displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
  });

  test('AUTO_LOGIN_005 - Login with empty password', async ({ page }) => {
    // Step 1: Open login page
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter username
    await page.locator('#user-name').fill('standard_user');

    // Step 3: Leave password empty

    // Step 4: Click login button
    await page.locator('#login-button').click();

    // Expected Result: Password required error should be displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Password is required');
  });

  test('AUTO_LOGIN_006 - Locked user cannot login', async ({ page }) => {
    // Step 1: Open login page
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter locked user username
    await page.locator('#user-name').fill('locked_out_user');

    // Step 3: Enter valid password
    await page.locator('#password').fill('secret_sauce');

    // Step 4: Click login button
    await page.locator('#login-button').click();

    // Expected Result: Locked user error should be displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  });

});