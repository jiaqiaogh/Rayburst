// Independent extension update checker; no desktop API dependency.
(() => {
  const root = 'https://raw.githubusercontent.com/jiaqiaogh/Rayburst/DownLoad/';
  const alarm = 'rayburst-extension-update';
  const key = 'rayburstExtensionUpdate';
  const current = chrome.runtime.getManifest().version;
  let pending;
  function newer(a, b) {
    const x = a.split('.').map(Number), y = b.split('.').map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const d = (x[i] || 0) - (y[i] || 0);
      if (d) return d > 0;
    }
    return false;
  }
  function check() {
    if (pending) return pending;
    pending = (async () => {
      try {
        const res = await fetch(root + 'latest.json?t=' + Date.now(), {cache:'no-store', signal:AbortSignal.timeout(10000)});
        if (!res.ok) throw Error('HTTP ' + res.status);
        const data = await res.json();
        if (typeof data.version !== 'string' || !/^\d+(\.\d+){1,3}$/.test(data.version) ||
            data.filename !== 'Rayburst-Connect-' + data.version + '.crx' ||
            !/^[a-f0-9]{64}$/i.test(data.sha256)) throw Error('Invalid update metadata');
        const state = {current, latest:data.version, available:newer(data.version,current), filename:data.filename, checkedAt:Date.now()};
        await chrome.storage.local.set({[key]:state});
        return state;
      } catch (error) {
        const state = {current, error:true, reason:String(error?.message || error), checkedAt:Date.now()};
        await chrome.storage.local.set({[key]:state});
        return state;
      }
    })().finally(() => { pending = null; });
    return pending;
  }
  function start() {
    chrome.alarms.create(alarm,{periodInMinutes:1});
    void check();
  }
  chrome.runtime.onStartup.addListener(start);
  chrome.runtime.onInstalled.addListener(start);
  chrome.alarms.onAlarm.addListener(a => { if(a.name === alarm) void check(); });
  chrome.alarms.get(alarm).then(a => { if(!a) start(); else void check(); }).catch(()=>{});
  chrome.runtime.onMessage.addListener((m,s,reply) => {
    if(s.id !== chrome.runtime.id || !m || ![chrome.runtime.getURL('popup.html'),chrome.runtime.getURL('options.html')].some(url => s.url === url || s.url?.startsWith(url+'#') || s.url?.startsWith(url+'?'))) return;
    if(m.type === 'rayburst-update-check') { check().then(reply,()=>reply({error:true})); return true; }
    if(m.type === 'rayburst-update-download') {
      check().then(async state => {
        if(!state.available) return {error:true};
        const id = await chrome.downloads.download({url:root+state.filename,filename:state.filename,saveAs:true});
        return {id};
      }).then(reply,()=>reply({error:true}));
      return true;
    }
  });
})();
