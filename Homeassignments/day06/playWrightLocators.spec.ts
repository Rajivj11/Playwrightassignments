import test from '@playwright/test'
test("Playwright Locators classwork", async ({page}) => {

    await page.goto("https://login.salesforce.com/")
    await page.getByRole('textbox',{name:'username'}).fill("dilipkumar.rajendran@testleaf.com")
    await page.getByRole('textbox',{name:'password'}).fill("TestLeaf@2025")
    await page.getByText("Remember me").click()
    await page.getByRole('button',{name:'Log In'}).click()
    await page.waitForTimeout(5000)
    console.log(await page.title())
   






})