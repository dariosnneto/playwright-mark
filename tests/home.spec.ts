// Import 'test' function to define test cases and 'expect' function for assertions from Playwright test library
import { test, expect } from '@playwright/test'

// Define a test case named 'webapp must be online' that verifies the web application is accessible
// The test receives a destructured 'page' object (Playwright's Page instance) for browser interactions
test('webapp must be online', async ({ page }) => {
    // Navigate the browser to the web application URL at the specified IP address and port
    await page.goto('http://192.168.100.121:8080/')
    // Assert that the page title matches the expected Portuguese text "Gerencie suas tarefas com Mark L" (Manage your tasks with Mark L)
    await expect(page).toHaveTitle('Gerencie suas tarefas com Mark L')
    // Wait for 3000 milliseconds (3 seconds) - typically used for visual verification or allowing time for async operations
    await page.waitForTimeout(3000)
})
