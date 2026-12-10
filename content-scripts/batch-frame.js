(() => {
  const extensionOrigin = chrome.runtime.getURL('/').replace(/\/$/, '');
  const ancestors = Array.from(location.ancestorOrigins || []);
  if (!ancestors.includes(extensionOrigin)) return;
  let lastTitle;
  const report = () => {
    if (document.title === lastTitle) return;
    lastTitle = document.title;
    chrome.runtime.sendMessage({type:'RAYBURST_OFFSCREEN_FRAME', title:document.title, offscreenAncestor:true, root:ancestors[0]===extensionOrigin, slot:window.name.startsWith('rayburst-probe-')?window.name.slice(15):''}).catch(()=>{});
  };
  report();
  const observer = new MutationObserver(report);
  observer.observe(document, {subtree:true, childList:true, characterData:true});
  window.addEventListener('pagehide', () => observer.disconnect(), {once:true});
  document.addEventListener('DOMContentLoaded', report, {once:true});
  window.addEventListener('load', report, {once:true});
})();
