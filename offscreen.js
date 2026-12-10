const frames = new Map();
chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (sender.id !== chrome.runtime.id || typeof message?.slot !== 'string') return;
  if (message.type === 'RAYBURST_OFFSCREEN_CLEAR') {
    frames.get(message.slot)?.remove();
    frames.delete(message.slot);
    reply({ok:true});return;
  }
  if (message.type !== 'RAYBURST_OFFSCREEN_LOAD') return;
  const url = new URL(message.url);
  if (!['http:', 'https:'].includes(url.protocol)) return;
  frames.get(message.slot)?.remove();
  const frame = document.createElement('iframe');
  frame.allow = 'autoplay';
  frame.name = 'rayburst-probe-'+message.slot;
  frame.src = url.href;
  frames.set(message.slot, frame);
  document.body.appendChild(frame);
  reply({ok:true});
});
