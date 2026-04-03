(function() {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const keyMap = { ArrowUp: "ArrowUp", ArrowDown: "ArrowDown", ArrowLeft: "ArrowLeft", ArrowRight: "ArrowRight" };
  async function clickKey(key, interval_ms) {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: key, code: key, bubbles: true }));
    await sleep(interval_ms);
    document.dispatchEvent(new KeyboardEvent("keyup", { key: key, code: key, bubbles: true }));
    await sleep(interval_ms);
  }
  function getElement(selector) { try { return document.querySelector(selector); } catch (error) { return null; } }
  // function getAdventureButton() { try { return document.querySelector("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div.game__5c62c > div.activityButton__8af73 > div.button__65fca.buttonWhite__65fca.clickable__5c90e > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); } catch (error) { return null; } }
  // function getCraftingButton() { try { return document.querySelector("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div:nth-child(2) > div.button__65fca.buttonWhite__65fca.clickable__5c90e:not(:disabled__65fca) > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); } catch (error) { return null; } }
  // function getCombatButton() { try { return document.querySelector("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div:nth-child(3) > div.button__65fca.buttonWhite__65fca.clickable__5c90e:not(:disabled__65fca) > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); } catch (error) { return null; } }
  function getAdventureButton() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div.game__5c62c > div.activityButton__8af73 > div.button__65fca.buttonWhite__65fca.clickable__5c90e > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); }
  function getCraftingButton() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div:nth-child(2) > div.button__65fca.buttonWhite__65fca.clickable__5c90e:not([class*='disabled__65fca']) > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); }
  function getCombatButton() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.main__8e80e > div > div.actions__8e80e > div.gameActions__8e80e > div:nth-child(3) > div.button__65fca.buttonWhite__65fca.clickable__5c90e:not([class*='disabled__65fca']) > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.hasAsset__65fca.activityButtonText__8af73.text_a2a25a"); }
  var AdventureButton = getAdventureButton();
  var CraftingButton = getCraftingButton();
  var CombatButton = getCombatButton();
  async function Combat(load_interval_ms, click_interval_ms) { // Support for Warrior and Ranger
    await sleep(load_interval_ms);
    function getPriestGameContainer() { return getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div:nth-child(2) > div > div.game__24749 > div"); }
    var priestGameContainer = getPriestGameContainer();
    if (priestGameContainer != null) {
      var cards = Array.from(priestGameContainer.querySelectorAll("div[class^='gridRow'] > div[class^='gridItem']"));
      var groups = new Map();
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
      var continueBtn = getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div:nth-child(2) > div > div.rewardsContainer__24749 > div > div.continueButtonWrapper__24749 > div > div > div.heading-xxl\\/normal_cf4812.visibleText__65fca.text__65fca.text_a2a25a");
      if (continueBtn != null) continueBtn.click();
      await sleep(load_interval_ms);
    }
  }
  async function Crafting(load_interval_ms, click_interval_ms) {
    // for (var round = 0; round < 3; round++) 
    var round = 0;
    while (round < 3) {
      await sleep(load_interval_ms);
      var container = getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.container__24749 > div.game__24749 > div > div.craftingContainer__34527 > div.sequences__34527");
      if (container == null) continue;
      else {
        var actions = Array.from(container.querySelectorAll("img")).map(img => img.alt);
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
      round++;
    }
    await sleep(load_interval_ms);
    var continueBtn = getElement("#app-mount > div.appAsidePanelWrapper_a3002d > div > div:nth-child(6) > div > div.container__73695 > div.container__24749 > div.rewardsContainer__24749 > div > div.continueButtonWrapper__24749 > div > div");
    if (continueBtn != null) continueBtn.click();
    await sleep(load_interval_ms);
  }
  async function main() {
    AdventureButton = getAdventureButton();
    CraftingButton = getCraftingButton();
    CombatButton = getCombatButton();
    if (CombatButton != null) {
      CombatButton.click();
      await Combat(1000, 200);
    } else if (CraftingButton != null) {
      CraftingButton.click();
      await Crafting(1000, 200);
    } else if (AdventureButton != null) {
      AdventureButton.click();
    }
  }
  (async () => {
    while (true) {
      await sleep(10);
      main();
    }
  })();
})();
