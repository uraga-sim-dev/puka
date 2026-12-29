// The two complete interface packs retain their historical saved indices.
// Species labels use language codes and fall back to the scientific name.
(()=>{
 const profiles=[
  {code:'ja',voice:'ja-JP',direction:'ltr'},
  {code:'en',voice:'en-US',direction:'ltr'}
 ];
 function profile(index){return profiles[index]||profiles[0]}
 function name(p,index){
  const code=typeof index==='string'?index:profile(index).code;
  const local=p.names?.[code]||p[code];
  return (typeof local==='string'&&local.trim())||p.latin||p.en||p.ja||'';
 }
 function apply(index){
  const locale=profile(index),root=document.documentElement;
  root.lang=locale.code;root.dir=locale.direction;
 }
 window.Language=Object.freeze({profiles,profile,name,apply});
})();
