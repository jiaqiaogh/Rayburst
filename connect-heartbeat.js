function rayburstStartHeartbeat(getClient) {
  const alarm = 'rayburst-connect-heartbeat';
  let busy = false;
  async function beat() {
    if (busy) return;
    busy = true;
    try {
      const client = getClient();
      const config = client.config;
      if (!config?.port) { rayburstToolbarConnection(false); return; }
      let { rayburstHeartbeatInstance: instance } = await chrome.storage.local.get('rayburstHeartbeatInstance');
      if (!instance) {
        instance = crypto.randomUUID();
        await chrome.storage.local.set({ rayburstHeartbeatInstance: instance });
      }
      const response = await fetch(`http://${config.host || '127.0.0.1'}:${config.port}/extension/heartbeat`, {
        method: 'POST',
        headers: { ...client.authHeaders(), 'Content-Type': 'application/json', 'X-Rayburst-Client': 'rayburst-connect' },
        body: JSON.stringify({ instance, version: chrome.runtime.getManifest().version }),
        signal: AbortSignal.timeout(1800)
      });
      rayburstToolbarConnection(response.ok);
    } catch (_) { rayburstToolbarConnection(false); } finally { busy = false; }
  }
  chrome.alarms.onAlarm.addListener(a => { if (a.name === alarm) void beat(); });
  chrome.alarms.get(alarm).then(a => { if (!a) return chrome.alarms.create(alarm, { periodInMinutes: 0.5 }); }).catch(()=>{});
  setInterval(() => void beat(), 2000);
  void beat();
}
