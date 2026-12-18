// Toolbar presentation only: consume existing heartbeat and update state.
const rayburstToolbarConnection = (() => {
  const key = 'rayburstExtensionUpdate';
  const current = chrome.runtime.getManifest().version;
  let connected = false, available = false, revision = 0, running = false;
  const originals = Promise.all([16,32,48].map(async size => {
    const response = await fetch(chrome.runtime.getURL('icons/'+size+'.png'));
    if (!response.ok) throw Error('Icon HTTP '+response.status);
    return [size, await createImageBitmap(await response.blob())];
  }));
  async function render() {
    if (running) return;
    running = true;
    try {
      const sources = await originals;
      let rendered;
      do {
        rendered = revision;
        const imageData = {};
        for (const [size, bitmap] of sources) {
          const canvas = new OffscreenCanvas(size,size);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(bitmap,0,0,size,size);
          if (!connected) {
            const pixels = ctx.getImageData(0,0,size,size);
            for (let i=0;i<pixels.data.length;i+=4) {
              const gray = Math.round(.2126*pixels.data[i]+.7152*pixels.data[i+1]+.0722*pixels.data[i+2]);
              pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=gray;
            }
            ctx.putImageData(pixels,0,0);
          }
          if (available) {
            const radius = Math.max(2,size*.14);
            ctx.beginPath();
            ctx.arc(size-radius-0.5,radius+0.5,radius,0,Math.PI*2);
            ctx.fillStyle='#22c55e'; ctx.fill();
            ctx.lineWidth=Math.max(.6,size*.025); ctx.strokeStyle='#ffffff'; ctx.stroke();
          }
          imageData[size]=ctx.getImageData(0,0,size,size);
        }
        await chrome.action.setIcon({imageData});
      } while (rendered !== revision);
    } catch(error) { console.warn('Rayburst toolbar icon:',error); }
    finally { running=false; }
  }
  function refresh() { revision++; void render(); }
  function update(state) {
    const next = state?.current === current && state.available === true;
    if (next !== available) { available=next; refresh(); }
  }
  let storageChanged=false;
  chrome.storage.onChanged.addListener((changes,area) => {
    if(area==='local' && changes[key]) { storageChanged=true; update(changes[key].newValue); }
  });
  chrome.storage.local.get(key).then(data=>{if(!storageChanged) update(data[key]);}).catch(()=>{});
  refresh();
  return value => { const next=value===true; if(next!==connected) {connected=next;refresh();} };
})();
