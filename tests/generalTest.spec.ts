import { test, expect } from '@playwright/test';


// fixtures page and browser

test("basic test",async ({page})=>{ 

await page.goto("https://the-internet.herokuapp.com/");
let bool= await page.getByRole('link', {name:'A/B Testing'}).isEnabled()
bool &&= await page.getByRole('link', {name:'A/B Testing'}).isVisible()
console.log(bool)
if(bool){

    await page.getByRole('link', {name:'A/B Testing'}).click()
     expect(await page.getByRole('heading').innerText()).toBe('A/B Test Variation 1')
    await page.pause()
}
 })