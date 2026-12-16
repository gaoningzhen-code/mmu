// Gestures use battlefield units, independent of CSS pixels and screen density.
export function camera(canvas,deploy){
 const terrain=document.querySelector('#terrain'),reset=document.querySelector('#reset')
 const fingers=new Map()
 let zoom=1,x=0,y=0,start,anchor,drag=false
 const coords=e=>{
   const r=canvas.getBoundingClientRect()
   return [(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*500/r.height]
 }
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
 function pose(){
   const [a,b]=fingers.values()
   return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(1,distance(a,b))]:[...a,1]
 }
 function change(z,from,to){
   z=Math.min(3,Math.max(1,z))
   x=Math.min(0,Math.max(400*(1-z),to[0]-(from[0]-x)*z/zoom))
   y=Math.min(0,Math.max(500*(1-z),to[1]-(from[1]-y)*z/zoom))
   zoom=z
   terrain.style.transform='translate('+x/4+'%,'+y/5+'%) scale('+zoom+')'
   reset.textContent=zoom===1?'全图':zoom.toFixed(1)+'×'
 }
 const mid=[200,250]
 reset.onclick=()=>change(1,mid,mid)
 document.querySelector('#plus').onclick=()=>change(zoom+.5,mid,mid)
 document.querySelector('#minus').onclick=()=>change(zoom-.5,mid,mid)
 canvas.onwheel=e=>{
   e.preventDefault()
   const at=coords(e)
   change(zoom*Math.exp(-e.deltaY*.002),at,at)
 }
 canvas.onpointerdown=e=>{
   if(e.button!==0)return
   canvas.setPointerCapture(e.pointerId)
   fingers.set(e.pointerId,coords(e))
   drag=fingers.size>1
   start=anchor=pose()
 }
 canvas.onpointermove=e=>{
   if(!fingers.has(e.pointerId))return
   fingers.set(e.pointerId,coords(e))
   const next=pose()
   if(distance(start,next)>6)drag=true
   if(drag)change(zoom*next[2]/anchor[2],anchor,next)
   anchor=next
 }
 function release(e){
   if(!fingers.delete(e.pointerId))return
   const at=coords(e)
   if(!drag&&e.type==='pointerup'&&distance(start,at)<=6)
     deploy((at[0]-x)/zoom,(at[1]-y)/zoom)
   drag=true
   if(fingers.size)anchor=pose()
 }
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=release
 return ctx=>{
   ctx.resetTransform()
   ctx.clearRect(0,0,canvas.width,canvas.height)
   const scale=canvas.width/400
   ctx.setTransform(scale*zoom,0,0,scale*zoom,scale*x,scale*y)
 }
}
