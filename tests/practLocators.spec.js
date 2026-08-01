const{test,expect} =require('@playwright/test')
test('Locators' ,async ({page})=>{
    console.log("Hello")
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')
    await expect(page).toHaveTitle('Register Account')
    await expect(page).toHaveURL('https://tutorialsninja.com/demo/index.php?route=account/register')
    await expect(page.getByRole('heading',{name:'Register Account'})).toHaveText('Register Account');
    await page.locator('#input-firstname').fill('sandhya')
    
    await expect(page.locator('#input-firstname')).toHaveValue('sandhya')
   
    await expect(page.locator('#input-email')).toBeEnabled()
   
    await page.locator('input[value="1"][name="newsletter"]').check()
    
    await expect(page.locator('input[value="1"][name="newsletter"]')).toBeChecked();
    await page.locator('input[name="agree"]').check()
    await expect(page.locator('input[name="agree"]')).toBeChecked();
    await expect(page.locator('input')).toHaveCount(14)
});


   

   

   