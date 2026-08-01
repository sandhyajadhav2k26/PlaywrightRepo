const{test,expect}= require ('@playwright/test');

test('prac',async({page})=>{
  await page.goto('https://speedwaytech.co.in/sample.html');
  console.log("Done");
  await page.locator('[name="uname"]').fill('Sandhya');
  console.log("Good Done");
  
  await page.locator('[name="pwd"]').fill('Jadhav');
  console.log("V Good job");
  await page.locator('#female').click();
  await page.locator('[name="city"]').selectOption('Chennai');
  page.pause();
  console.log("you win the game dear");
  await page.locator('[name="city"]').selectOption({index:0});
  //Kolkatta
  await page.locator('[name="city"]').selectOption({label:'Kolkatta'});
  console.log("last Done");


});

