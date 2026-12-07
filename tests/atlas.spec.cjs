const {test,expect}=require('@playwright/test');
for(const viewport of [{width:1280,height:900},{width:390,height:844}]){
 test('atlas renders and navigates '+viewport.width,async({page})=>{
  await page.setViewportSize(viewport);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8000/?year=-1999');
  await expect(page.locator('#yearLabel')).toHaveText('2000 BCE');
  await expect(page.locator('#coverage')).toContainText('historical locations');
  await expect(page.locator('#map .leaflet-overlay-pane svg path').first()).toBeVisible();
  await page.locator('#theme').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.locator('#theme').selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await page.locator('#all').click();
  await expect(page.locator('#yearLabel')).toHaveText('All recorded dates');
  await page.locator('#historySearch').fill('Nalanda');
  await expect(page.locator('#searchResults')).toContainText('Nalanda');
  await page.locator('#searchResults button').first().click();
  await expect(page.locator('#detail')).toContainText('Nalanda');
  expect(errors).toEqual([]);
 });
}
