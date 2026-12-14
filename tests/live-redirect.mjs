// Live cutover verification; no account or customer data and no writes.
import {chromium} from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch();
const context=await browser.newContext({serviceWorkers:"block"}),page=await context.newPage();
const old="https://lagoinhapombalcafe.github.io/",dest="https://rafaelgiacometti-beep.github.io/rg3d/cultonexo/cafe/";
try{
 await page.goto(old+"#/cliente");await page.waitForURL(dest+"#/cliente",{timeout:25000});
 await page.locator(".main-header").waitFor({state:"visible"});
 await page.goto(old+"#/caixa");await page.waitForURL(dest+"#/caixa");await page.locator("#login").waitFor({state:"visible"});
 await page.goto(old+"marmitex.html#/marmitex");await page.waitForURL(dest+"marmitex.html#/marmitex");await page.locator(".mxt-header").waitFor({state:"visible"});
 await page.goto(old+"?legacy=1#/cliente");await page.locator(".main-header").waitFor({state:"visible"});assert.equal(new URL(page.url()).origin,new URL(old).origin);
 await page.goto(old+"?legacy=0#/cliente");await page.waitForURL(dest+"#/cliente");
 console.log("LIVE_REDIRECT_AND_EMERGENCY_FALLBACK_OK");
}finally{await browser.close();}
