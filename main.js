const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const keyMap = { ArrowUp: "ArrowUp", ArrowDown: "ArrowDown", ArrowLeft: "ArrowLeft", ArrowRight: "ArrowRight" };
async function clickKey(key, interval_ms) {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: key, code: key, bubbles: true }));
  await sleep(interval_ms);
  document.dispatchEvent(new KeyboardEvent("keyup", { key: key, code: key, bubbles: true }));
  await sleep(interval_ms);
}

function getElement(selector) { try { return document.querySelector(selector); } catch (error) { return null; } }

function tryClick(selector) { try { document.querySelector(selector).click(); } catch (error) { console.error("Error trying to click " + selector); } }
function tryClick_TryAgainButton() { 
  tryClick("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6)");
  tryClick("#«r37» > div > div > div > div > div.footer__0cc07 > div > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.button__0cc07.text_a2a25a"); 
}
function tryClick_ReturnButton() { tryClick("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.container__24749 > div.leftHeader__24749 > div > div > div.content__8128e"); }

function getAdventureButton() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div.game__5c62c > div.activityButton__8af73 > div.button__65fca.buttonWhite__65fca.clickable__5c90e > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); }
function getCraftingButton() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div:nth-child(2) > div.button__65fca.buttonWhite__65fca.clickable__5c90e:not([class*='disabled__65fca']) > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); }
function getCombatButton() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div:nth-child(3) > div.button__65fca.buttonWhite__65fca.clickable__5c90e:not([class*='disabled__65fca']) > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); }
function getPriestGameContainer() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div:nth-child(2) > div > div.game__24749 > div.grid__0dcd3"); }
function getWarriorGameContainer() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div.root__5c9fc.enterDone__5c9fc > div.container__73695 > div:nth-child(2) > div > div > div.game__24749"); }
function getRangerGameContainer() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div:nth-child(2) > div > div.game__24749 > div.container_b6b008"); }
var AdventureButton = getAdventureButton();
var CraftingButton = getCraftingButton();
var CombatButton = getCombatButton();
var priestGameContainer = getPriestGameContainer();
var warriorGameContainer = getWarriorGameContainer();
var rangerGameContainer = getRangerGameContainer();

async function Achievement_CuriousCat() { 
  var i=10;
  while (i>0) {
    await sleep(100);
    try { document.querySelector("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.wrapper_f61205 > div.border_fae467.borderBlack_fae467.panel_f61205 > div:nth-child(2) > div > div > div.content__8128e.buttonContent_f61205").click(); } catch (error) { continue; }
    await sleep(100);
    try { document.querySelector("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.page_b13d46 > div.header_b13d46 > div > div > div.content__8128e").click(); } catch (error) { continue; }
    i--;
  }
}
async function Achievement_WrongGame() { 
  var i=500;
  while (i>0) {
    await sleep(100);
    try { getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.content__8e80e > div.dragonContainer__8e80e > div.dragonClickable__8e80e").click(); } catch (error) { continue; }
    i--;
  }
}

async function Combat(load_interval_ms, click_interval_ms) { // Support for Warrior and Ranger
  await sleep(load_interval_ms);
  priestGameContainer = getPriestGameContainer();
  warriorGameContainer = getWarriorGameContainer();
  rangerGameContainer = getRangerGameContainer();
  if (priestGameContainer != null) {
    let cards = Array.from(priestGameContainer.querySelectorAll("div[class^='gridRow'] > div[class^='gridItem']"));
    let groups = new Map();
    cards.forEach(card => {
      const svg = card.querySelector("svg");
      if (!svg) return;
      const key = svg.outerHTML;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(card);
    });
    for (const [key, group] of groups.entries()) {
      if (group.length !== 3) {
        console.warn("not a group of 3:", group);
        continue;
      }
      for (const card of group) {
        card.click();
        await sleep(click_interval_ms);
      }
      await sleep(click_interval_ms*2);
    }
  } else
  if (warriorGameContainer != null) {
  } else
  if (rangerGameContainer != null) {
    for (let i = 0; i < 10; i++) {
      rangerGameContainer.querySelector("div.targetContainer_b6b008 > div.clickable__5c90e").click();
      await sleep(click_interval_ms*2);
    }
  }
  await sleep(load_interval_ms);
  tryClick("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div:nth-child(2) > div > div.rewardsContainer__24749 > div > div.continueButtonWrapper__24749 > div > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.text_a2a25a");
  tryClick("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div:nth-child(2) > div > div.rewardsContainer__24749 > div > div.continueButtonWrapper__24749 > div > div > div.heading-xxl\\/normal_cf4812.hiddenText__65fca.text__65fca.text_a2a25a");
  tryClick("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div:nth-child(2) > div > div.rewardsContainer__24749 > div > div.continueButtonWrapper__24749 > div > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.text_a2a25a");
  tryClick("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div:nth-child(2) > div > div.rewardsContainer__24749 > div > div.continueButtonWrapper__24749 > div > div > div.heading-xxl\\/normal_cf4812.text__65fca.text_a2a25a");
  tryClick_ReturnButton()
  await sleep(load_interval_ms);
}
async function Crafting(load_interval_ms, click_interval_ms) {
  var round = 3; while (round > 0) {
    await sleep(load_interval_ms);
    const container = getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.container__24749 > div.game__24749 > div > div.craftingContainer__34527 > div.sequences__34527");
    if (container == null) continue;
    else {
      let actions = Array.from(container.querySelectorAll("img")).map(img => img.alt);
      console.log("actions sequence:", actions);
      for (const act of actions) {
        const key = keyMap[act];
        if (!key) {
          console.warn("unknown action:", act);
          continue;
        }
        await clickKey(key);
        await sleep(click_interval_ms);
      }
    }
    round--; 
  }
  await sleep(load_interval_ms);
  tryClick("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.container__24749 > div.rewardsContainer__24749 > div > div.continueButtonWrapper__24749 > div > div");
  tryClick_ReturnButton();
  await sleep(load_interval_ms);
}
var runmain = true;
async function main() {
  while (runmain) {
    tryClick_TryAgainButton();
    tryClick_ReturnButton();
    await sleep(10);
    AdventureButton = getAdventureButton();
    CraftingButton = getCraftingButton();
    CombatButton = getCombatButton();
    if (CombatButton != null) { CombatButton.click(); await Combat(1000, 200); } else 
    if (CraftingButton != null) { CraftingButton.click(); await Crafting(1000, 200); } else 
    if (AdventureButton != null) { AdventureButton.click(); }
  }
}
