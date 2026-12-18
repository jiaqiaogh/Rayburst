// Shared popup/settings update presentation.
(() => {
  const key = 'rayburstExtensionUpdate';
  const zh = chrome.i18n.getUILanguage().startsWith('zh');
  const t = (a,b) => zh?a:b;
  const popup = location.pathname.endsWith('/popup.html');
  const current = chrome.runtime.getManifest().version;
  let state, busy = false, notice = '';
  const panel = document.createElement('div');
  panel.id = 'rayburst-update-panel';
  panel.style.cssText = 'box-sizing:border-box;margin:8px 12px;padding:9px 12px;border:1px solid #8054d655;border-radius:8px;font:12px system-ui;display:none;align-items:center;gap:8px;flex-wrap:wrap';
  const label = document.createElement('span');
  label.style.flex = '1';
  const button = document.createElement('button');
  button.type = 'button';
  button.style.cssText = 'border:0;border-radius:5px;background:#8054d6;color:white;padding:6px 10px;cursor:pointer;white-space:nowrap';
  panel.append(label,button);
  const dot = document.createElement('span');
  dot.style.cssText = 'position:absolute;right:-7px;top:0;width:6px;height:6px;background:#22c55e;border-radius:50%;display:none;pointer-events:none';
  function mount() {
    if(popup) {
      const version = document.querySelector('.popup-header__version');
      if(version && dot.parentNode !== version) { version.style.position='relative'; version.append(dot); }
      const header = document.querySelector('.popup-header');
      if(header && !panel.isConnected) header.after(panel);
    } else if(!panel.isConnected) document.body.prepend(panel);
  }
  function render() {
    mount();
    const available = state?.current === current && state.available;
    dot.style.display = available?'block':'none';
    panel.style.display = !popup || available ? 'flex':'none';
    label.textContent = notice || (available ? t('发现新版本 ','New version ')+state.latest : state?.error ? t('检查更新失败','Update check failed') : state?.latest ? t('已是最新版本 ','Up to date ')+current : t('当前版本 ','Current version ')+current);
    button.textContent = busy?t('处理中…','Working…'):available?t('立即更新插件','Download update'):t('检查更新','Check for updates');
    button.disabled = busy;
  }
  button.addEventListener('click',async () => {
    if(busy) return;
    const download = state?.current === current && state.available;
    busy=true; notice=''; render();
    try {
      const result=await chrome.runtime.sendMessage({type:download?'rayburst-update-download':'rayburst-update-check'});
      if(download) notice=result?.error?t('下载失败，请重试','Download failed; retry'):t('已请求下载，请按浏览器提示安装','Download requested; follow browser installation prompts');
      else state=result;
    } catch (_) { notice=t('操作失败，请重试','Failed; retry'); }
    finally { busy=false; render(); }
  });
  chrome.storage.onChanged.addListener((changes,area) => {
    if(area==='local' && changes[key]) { state=changes[key].newValue; render(); }
  });
  if(popup) new MutationObserver(() => { if(!panel.isConnected || !dot.isConnected) mount(); }).observe(document.getElementById('app'),{childList:true,subtree:true});
  chrome.storage.local.get(key).then(data=>{state=data[key];render();}).catch(()=>render());
})();
