// Classify by successful discovery capability, not hostname.
// Each batch owns its strategy; failed strategies are retried only on reclassification.
globalThis.rayburstResourceCore=Object.freeze({
 createSession(){
  let preferred=null;
  return {
   async discover(address,{diag,signal,usable,staticDiscover,offscreenDiscover,tabDiscover}){
    const routes={static:staticDiscover,offscreen:offscreenDiscover,tab:tabDiscover};
    const order=[...new Set([preferred,'static','offscreen','tab'].filter(Boolean))];
    let title='',lastError;
    for(const route of order){
     signal.throwIfAborted();
     diag('调用探测路径 '+route);
     try{
      const result=await routes[route](address,diag,signal,title);
      signal.throwIfAborted();
      if(result.title)title=result.title;else result.title=title;
      if(!usable(result))continue;
      preferred=route;
      diag('网站技术类型 '+(result.category||route)+'；后续复用 '+route);
      return result;
     }catch(err){signal.throwIfAborted();lastError=err;diag(route+' 探测失败 '+String(err.message||err));}
    }
    preferred=null;
    throw lastError||Error('未返回有效资源和标题');
   }
  };
 }
});
