const {test,expect}=require('@playwright/test');
test('Production: loads and has scoring controls',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const start=Date.now();const response=await page.goto('https://dartarena.no/',{waitUntil:'domcontentloaded',timeout:30000});
 expect(response.status()).toBeLessThan(400);expect(new URL(page.url()).hostname).toBe('dartarena.no');
 expect(await page.title()).toContain('DartArena');
 await expect(page.locator('#match .scoreactions #bustBtn')).toHaveCount(1);
 expect(await page.locator('#match .scoreactions button').evaluateAll(bs=>bs.map(b=>b.textContent.trim().toUpperCase()))).toEqual(['ANGRE','BUST','REGISTRER POENG ↵']);
 expect(errors).toEqual([]);console.log('Load ms:',Date.now()-start);
});
test('Production: isolated match, layout and reload',async({page})=>{
 await page.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='dartarena.no'&&['GET','HEAD'].includes(r.request().method())?r.continue():r.abort()});
 await page.goto('https://dartarena.no/');await page.evaluate(()=>{start(0);openMatch(false)});
 const row=page.locator('#match .scoreactions');await expect(row).toBeVisible();
 const a=await row.locator('.backkey').boundingBox(),b=await row.locator('#bustBtn').boundingBox(),c=await row.locator('.primary').boundingBox();
 expect(a.x).toBeLessThan(b.x);expect(b.x).toBeLessThan(c.x);expect(Math.abs(a.y-b.y)).toBeLessThan(2);expect(c.width).toBeGreaterThan(a.width*1.8);
 await page.evaluate(()=>{entry='60';submitScore()});await page.reload();await expect(page.locator('#match')).toBeVisible();expect(await page.evaluate(()=>s.left[0])).toBe(441);
 await row.locator('.backkey').click();expect(await page.evaluate(()=>s.left[0])).toBe(501);
});
