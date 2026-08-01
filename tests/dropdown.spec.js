const{test,expect}=require('@playwright/test')
test('dropdown',async({page})=>{
    
     //await page.goto('https://www.google.com/');
    await page.goto('https://speedwaytech.co.in/testing-02/PracticeAutomation/');
        
        
    console.log("Google");
    page.pause();
});