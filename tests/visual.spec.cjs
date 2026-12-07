const {test,expect}=require('@playwright/test');
for(const width of [390,1280]){
 test('visual atlas '+width,async({browser})=>{
  const context=await browser.newContext({viewport:{width,height:844}});
  const page=await context.newPage();
  await page.goto('http://localhost:8765/visual.html');
  await expect(page.locator('#visualStatus')).toHaveText(/visible dated records/,{timeout:30000});
  await expect(page.locator('.maplibregl-canvas')).toBeVisible();
  await page.locator('#visualAll').check();
  await expect(page.locator('#records button').filter({hasText:'Nalanda'})).toBeVisible();
  await page.locator('#records button').filter({hasText:'Nalanda'}).click();
  await expect(page.locator('#visualDetail')).toContainText('Nalanda');
  await page.locator('#visualLayers input[value=learning]').uncheck();
  await expect(page.locator('#records button').filter({hasText:'Nalanda'})).toHaveCount(0);
  await page.locator('#appearance').selectOption('dark');
  await expect(page.locator('html')).toHaveCSS('color-scheme','dark');
  await context.close();
 });
}
