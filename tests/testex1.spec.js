const{test,except} = require('@playwright/test');
test('Actitime',async({page})=>{
    //const { chromium } = require('playwright');

    await page.goto('https://online.actitime.com/abc/login.do');

    await page.locator('#username').fill('speedwaytech74@gmail.com');

    await page.locator('[name="pwd"]').fill('Sujeet@123');

    await page.locator('#loginButton').click();

    await page.locator('[data-testid="popup_menu_button_profile"]').click();

    await page.getByText('Logout').click();
 
  
});