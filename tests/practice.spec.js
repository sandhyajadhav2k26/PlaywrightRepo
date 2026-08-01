const{test,expect}=require('@playwright/test');
test('practice',async({page})=>{
await page.goto('https://www.flipkart.com/');
await page.getByPlaceholder('Search for Products, Brands and More').first().fill('iphone');
//await page.getByTitle('Search for Products, Brands and More').click();
await page.getByRole('button',{name:'Search for Products, Brands and More',exact:true}).click();
});