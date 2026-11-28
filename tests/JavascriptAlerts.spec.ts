import {test, expect} from '@playwright/test';

test ('handling JS alerts', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('I am a JS Alert');
        console.log('Alert message:', dialog.message());
        //await page.pause();
        await dialog.accept();
    });

    await page.getByText('Click for JS Alert').click();

    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
    //await page.pause();
});

test ('clicking JS confirm', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('I am a JS Confirm');
        console.log('Confirm message:', dialog.message());
        await dialog.dismiss();
    });

    await page.getByText('Click for JS Confirm').click();

    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
    //await page.pause();
})

test ('clicking JS prompt', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toBe('I am a JS prompt');
        console.log('Prompt message:', dialog.message());
        await dialog.accept('Playwright');
    });

    await page.getByText('Click for JS Prompt').click();

    await expect(page.locator('#result')).toHaveText('You entered: Playwright');
    //await page.pause();
})