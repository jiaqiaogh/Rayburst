// Shared website discovery routing; browser-specific operations are injected.
globalThis.rayburstResourceCore=Object.freeze({
 strategy(address){
  const host=new URL(address).hostname.toLowerCase();
  return host==='xiaoyakankan.com'||host.endsWith('.xiaoyakankan.com')?'tab':'offscreen';
 },
 async discover(address,{diag,signal,usable,staticDiscover,offscreenDiscover,tabDiscover}){
  let result={items:[],title:''};
  try{result=await staticDiscover(address,diag,signal);}catch(err){signal.throwIfAborted();diag('静态解析失败 '+String(err.message||err));}
  if(usable(result)){diag('主动解析成功，跳过离屏');return result;}
  const title=result.title;
  const strategy=this.strategy(address);
  diag(strategy==='tab'?'静态无有效资源，调用普通标签页嗅探':'静态无有效资源，调用现有离屏探测');
  result=await (strategy==='tab'?tabDiscover:offscreenDiscover)(address,diag,signal,title);
  if(!result.title)result.title=title;
  return result;
 }
});
