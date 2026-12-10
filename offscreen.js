chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if(sender.id===chrome.runtime.id && message?.type==='RAYBURST_OFFSCREEN_CLEAR'){document.body.replaceChildren();reply({ok:true});return;}
  if (sender.id !== chrome.runtime.id || message?.type !== 'RAYBURST_OFFSCREEN_LOAD') return;
  const url = new URL(message.url);
  if (!['http:', 'https:'].includes(url.protocol)) return;
  const frame = document.createElement('iframe');
  frame.allow = 'autoplay';
  frame.src = url.href;
  document.body.replaceChildren(frame);
  reply({ok:true});
});
