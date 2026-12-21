import {bridgeCursor} from './cursor.mjs';
const canvas=document.querySelector('#lab'),notice=document.querySelector('#notice'),message=document.querySelector('#message');
const source=new URL('./assets/MotionLab.riv?v=34',import.meta.url);
const cdn='https://cdn.jsdelivr.net/npm/@rive-app/webgl2@2.50.0';
let scene,reset=()=>{},resize;
function fail(s){reset();resize?.disconnect();canvas.style.cursor='';canvas.hidden=true;notice.hidden=false;message.textContent=s;}
async function start(){
 let buffer;
 try{const res=await fetch(source,{credentials:'same-origin'});if(!res.ok)throw Error();buffer=await res.arrayBuffer();if(new TextDecoder().decode(new Uint8Array(buffer,0,4))!=='RIVE')throw Error();}
 catch{fail('The signed Rive export is not installed.');return;}
 try{
  await new Promise((ok,bad)=>{const s=document.createElement('script');s.src=cdn;s.onload=ok;s.onerror=bad;document.head.append(s);});
  const {Rive,RuntimeLoader,Layout,Fit,Alignment}=globalThis.rive;
  RuntimeLoader.setWasmUrl(cdn+'/rive.wasm');RuntimeLoader.setWasmFallbackUrl?.(cdn+'/rive_fallback.wasm');
  scene=new Rive({canvas,buffer,artboard:'main',stateMachines:'Motion Lab Controls',autoplay:true,autoBind:true,enableGPUCanvas:true,dispatchPointerExit:true,layout:new Layout({fit:Fit.Layout,alignment:Alignment.Center}),onLoad(){
   try{reset=bridgeCursor(canvas,scene.viewModelInstance);notice.hidden=true;canvas.hidden=false;resize=new ResizeObserver(()=>scene.resizeDrawingSurfaceToCanvas());resize.observe(canvas);scene.resizeDrawingSurfaceToCanvas();}
   catch{fail('The preview could not start. Check the signed export and WebGL2 support.');}
  },onLoadError(){fail('Rive could not open the signed export.');}});
  canvas.addEventListener('webglcontextlost',()=>fail('The graphics context stopped. Reload to retry.'));
 }catch{fail('The pinned Rive WebGL2 runtime could not load. Check your network and try again.');}
}
window.addEventListener('pagehide',()=>{reset();resize?.disconnect();scene?.cleanup();});start();
