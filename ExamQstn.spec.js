import { expect,test } from "@playwright/test";
test('kerprop',async({page})=>
{
    await page.goto("https://keralaproperty.in/member/register/");
    await expect(page).toHaveTitle("Real Estate Website in Kerala - Buy, Sell, Rent | Kerala Property")
    const option=page.locator("#listowner");
    await option.selectOption({label:"Builder"})
    await page.locator("#utitle").fill("Maya")
    await page.locator("#umail").fill("maya@yahoo.com")
    await page.locator("#memberpass").fill("maya1234")
    await page.locator("#repass").fill("maya1234")
    await page.locator("#umobile").fill("9856745678")
    await page.waitForTimeout(2000)
    await page.screenshot({path:".//Screenshot/keralaprop.png",fullPage:true})

})