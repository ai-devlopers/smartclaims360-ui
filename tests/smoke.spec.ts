import { test, expect } from '@playwright/test';

test.describe('SmartClaims360 Smoke Tests', () => {
  test('create a claim and verify it appears in the list', async ({ page }) => {
    await page.goto('http://localhost:5173');
    
    await expect(page).toHaveURL('http://localhost:5173/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
    
    await page.click('text=New Claim');
    await expect(page).toHaveURL('http://localhost:5173/claims/new');
    
    await page.fill('input[placeholder="Enter full name"]', 'Test User');
    await page.fill('input[type="number"]', '1000');
    await page.selectOption('select', 'AUTO');
    
    await page.click('button:has-text("Create Claim")');
    
    await expect(page.locator('h1')).toContainText('Claim Details');
    await expect(page.locator('text=Test User')).toBeVisible();
    await expect(page.locator('text=$1,000')).toBeVisible();
    
    await page.click('text=Claims');
    await expect(page).toHaveURL('http://localhost:5173/claims');
    
    await expect(page.locator('text=Test User')).toBeVisible();
    await expect(page.locator('text=$1,000')).toBeVisible();
    await expect(page.locator('text=AUTO')).toBeVisible();
    await expect(page.locator('text=NEW')).toBeVisible();
  });
  
  test('navigation works correctly', async ({ page }) => {
    await page.goto('http://localhost:5173');
    
    await page.click('text=Dashboard');
    await expect(page).toHaveURL('http://localhost:5173/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
    
    await page.click('text=Claims');
    await expect(page).toHaveURL('http://localhost:5173/claims');
    await expect(page.locator('h1')).toContainText('Claims');
    
    await page.click('text=New Claim');
    await expect(page).toHaveURL('http://localhost:5173/claims/new');
    await expect(page.locator('h1')).toContainText('Create New Claim');
  });
});
