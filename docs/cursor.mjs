export function bridgeCursor(canvas,vmi,host=window,doc=document){
 const opt=vmi?.boolean('avatarPointer'), intent=vmi?.string('cursor'), motion=vmi?.boolean('reduceMotion');
 if(!opt||!intent) throw new Error('V18 cursor bindings are missing.');
 const reduce=host.matchMedia('(prefers-reduced-motion: reduce)'),fine=host.matchMedia('(any-hover: hover) and (any-pointer: fine)');
 const stops=[];let inside=false,disposed=false;
 const on=(t,n,f,c=false)=>{t.addEventListener(n,f,c);stops.push(()=>t.removeEventListener(n,f,c));};
 const sync=()=>{if(motion&&motion.value!==reduce.matches)motion.value=reduce.matches;const on=!disposed&&inside&&fine.matches&&!reduce.matches&&!doc.hidden&&doc.hasFocus();if(opt.value!==on)opt.value=on;canvas.style.cursor=on&&intent.value==='hidden'?'none':'';};
 const reset=()=>{inside=false;sync();};
 const track=e=>{inside=e.pointerType==='mouse'&&e.isPrimary;sync();};
 for(const ev of ['pointerenter','pointermove','pointerdown']) on(canvas,ev,track,true);
 for(const ev of ['pointerleave','pointercancel','lostpointercapture','webglcontextlost']) on(canvas,ev,reset,true);
 on(host,'pointerdown',e=>{if(e.pointerType!=='mouse')reset();},true);
 for(const ev of ['blur','pagehide','resize']) on(host,ev,reset);
 on(doc,'visibilitychange',reset);on(reduce,'change',reset);on(fine,'change',reset);
 intent.on(sync);sync();
 return ()=>{disposed=true;stops.forEach(f=>f());intent.off(sync);reset();};
}
