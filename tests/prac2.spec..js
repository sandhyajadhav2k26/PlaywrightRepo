const { test, expect } = require('@playwright/test')

test('prac',async({page})=>{
    await page.goto('https://speedwaytech.co.in/sample.html');
    await console.log("google");
    await page.locator('#female').check();
    await expect(page.locator('#female')).toBeChecked();
    console.log('female is checked');
    page.pause();
    await expect(page.locator('#male')).not.toBeChecked();
    page.pause();
    
    console.log("speedway launch" );
});