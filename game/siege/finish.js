const sheet=new Image()
sheet.src='heroes.png'
const cache=new Map()
export function finish(p){
 return ['weapon','helmet','armor','pants','boots'].map(slot=>p.equipment[slot]?.enhanceLevel??0)
}
// The same transparent figure supplies the lowlights and a selective metal reflection pass.
function surface(k,levels){
 const key=k+':'+levels.join(',')
 if(cache.has(key))return cache.get(key)
 const layer=document.createElement('canvas'),n=540
 layer.width=layer.height=n
 const g=layer.getContext('2d'),w=sheet.width/3
 g.drawImage(sheet,k*w,0,w,sheet.height,0,0,n,n)
 const pixels=g.getImageData(0,0,n,n),a=pixels.data
 for(let i=0;i<a.length;i+=4){
   if(!a[i+3])continue
   const x=(i/4%n)/n,y=Math.floor(i/4/n)/n
   const slot=x>.69&&y>.47?0:y<.19?1:y<.60?2:y<.84?3:4
   const wing=k===0 && y<.46 && Math.abs(x-.5)>.12 && a[i+1]<a[i]*.48
   const t=(wing?.18:1)*levels[slot]/15
   const spec=Math.max(0,(a[i]*.45+a[i+1]*.45+a[i+2]*.1-56)/185)
   const bright=.86+.45*t
   for(let j=0;j<3;j++)a[i+j]=a[i+j]*bright+spec*t*t*[145,136,85][j]
 }
 g.putImageData(pixels,0,0)
 if(cache.size>14)cache.clear()
 cache.set(key,layer)
 return layer
}
function orbit(g,r,time,front,stars){
 g.save()
 g.scale(1,.27)
 g.lineWidth=.009
 g.strokeStyle='#ffc477ad'
 g.beginPath();g.arc(0,0,r,front?0:Math.PI,front?Math.PI:Math.PI*2);g.stroke()
 g.restore()
 for(let i=0;i<stars;i++){
   const a=time*1.65+i*2*Math.PI/stars
   if((Math.sin(a)>0)!==front)continue
   g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r*.27)
   g.shadowColor='#ff8500';g.shadowBlur=9;g.fillStyle='#fff7be'
   g.beginPath()
   for(let j=0;j<8;j++){
     const len=j%2?.011:.042
     g.lineTo(Math.cos(j*Math.PI/4)*len,Math.sin(j*Math.PI/4)*len)
   }
   g.fill();g.restore()
 }
}
export function figure(g,x,y,size,k,levels,count,flip=false,enemy=false){
 if(!sheet.naturalWidth)return
 const t=performance.now()/1000
 g.save();g.translate(x,y);g.scale(flip?-size:size,size)
 g.fillStyle='#0009';g.beginPath();g.ellipse(0,0,.34,.094,0,0,Math.PI*2);g.fill()
 if(count>=2)orbit(g,.42,t,false,count+1)
 const amount=levels.reduce((a,b)=>a+b,0)/75
 const layer=surface(k,levels)
 g.save()
 g.shadowColor=enemy?'#f32':k===1?'#97eeff':'#ff7214'
 g.shadowBlur=enemy?6:amount*amount*18
 if(enemy)g.filter='brightness(.63) saturate(1.8)'
 g.drawImage(layer,-.5,-.96,1,1)
 g.restore()
 if(amount>.45){
   g.save();g.globalCompositeOperation='lighter'
   g.globalAlpha=amount*amount*(.13+.06*Math.sin(t*3))
   g.drawImage(layer,-.5,-.96,1,1)
   g.restore()
 }
 if(count>=2)orbit(g,.42,t,true,count+1)
 g.restore()
}
