import {campaign,forge,price,risk,settle,Siege,troops,gems} from '../../engine/siege'
import {equip,deriveStats} from '../../engine/player'
import {enhancementRule,successRate} from '../../engine/enhance'
import {equipmentAttributes} from '../../engine/item'
const $=id=>document.querySelector(id), btn=(id,fn)=>$(id).onclick=fn
const ctx=$('canvas').getContext('2d'), modal=$('aside'), key='ember-pass-v1'
ctx.scale(2.4,2.4)
let c=campaign(), persistent=true
try{c=JSON.parse(localStorage.getItem(key))||c}catch{persistent=false}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(c))}catch{persistent=false}}
let army=[[0,0],[1,0],[0,1],[1,2]],choice=2,battle=null,fast=false
const p=c.p
function header(){
 $('#stage').textContent='第 '+String(c.stage).padStart(2,'0')+' 关  /  '+(c.lost?'追缴装备':'魔堡远征')
 $('#money').textContent='金币 '+p.gold+'  ·  宝石 '+Object.values(p.inventory).reduce((a,b)=>a+b,0)
}
function drawSetup(){
 header()
 $('#status').textContent=c.lost?'追缴中 · 不再掉装':c.stage<3?'新手保护 · 不掉装':risk(c)?'战败 25% 扣押一件':'未携带装备'
 $('#hint').textContent=army.length===6?'阵容已满，可撤回调整':'选择兵种，再点左路或右路增兵'
 $('#total').textContent='出战 '+army.length+' / 6'
 $('#deck').innerHTML=troops.map((t,i)=>'<button style="--pos:'+i*50+'%" class="'+(choice===i?'chosen':'')+'">'+t.name+'<small>'+t.role+'</small></button>').join('')
 Array.from($('#deck').children).forEach((el,i)=>el.onclick=()=>{choice=i;drawSetup()})
 ;['#left','#right'].forEach((id,l)=>{
   $(id).textContent=(l?'右':'左')+'路 · '+army.filter(x=>x[0]===l).length+(army.length<6?' ＋':'')
   $(id).disabled=army.length===6
   btn(id,()=>{if(army.length<6)army.push([l,choice]);drawSetup()})
 })
 $('#go').disabled=!army.length
 $('#go').textContent='进攻魔堡'
 $('#undo').textContent='撤回'
 $('#clear').textContent='清空'
 paint()
}
function workshop(msg=''){
 header()
 modal.hidden=false
 const s=deriveStats(p)
 modal.innerHTML='<div class="row"><h2>装备工坊</h2><button id="back">返回</button></div>全军攻击 +'+((s.attack-12)/.36).toFixed(1)+'%　生命 +'+((s.defense-8)/.16).toFixed(1)+'%<p id="notice"></p><small>随军装备 · 点击收回可存入安全仓库</small>'
 $('#notice').textContent=msg|| (persistent?'金币与宝石共同强化，最高 +15':'当前环境无法保存进度')
 btn('#back',()=>{modal.hidden=true;drawSetup()})
 function row(e,worn){
   const el=document.createElement('div'), attr=equipmentAttributes(e)
   el.className='row'
   el.innerHTML='<b style="color:'+({gold:'#ffcd50',purple:'#d699ff',blue:'#91ceff',white:'#eee'})[e.quality]+';text-shadow:0 0 '+(e.enhanceLevel>=9?e.enhanceLevel-4:0)+'px #ff6600">'+e.name+' +'+e.enhanceLevel+'<small>'+(attr.attack?'攻击 '+attr.attack.toFixed(1):'防御 '+attr.defense.toFixed(1))+'</small></b>'
   const action=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;el.append(b)}
   if(worn&&e.enhanceLevel<15){
     const n=e.enhanceLevel+1,r=enhancementRule(n)
     action('强化 '+Math.round(successRate(n,p.luck)*100)+'%',()=>{
       try{const res=forge(p,e);save();workshop(({success:'强化成功',destroyed:'装备已破碎',reset:'回退至 +7',downgrade:'降低一级'})[res])}catch(err){workshop(err.message)}
     })
     el.firstChild.insertAdjacentHTML('beforeend','<small>'+price(e)+' 金币 · '+gems[r.gemType]+' '+p.inventory[r.gemType]+'/'+r.gemCount+(n>=10?' · 可能碎装':n>=7?' · 失败降级':'')+'</small>')
   }
   action(worn?'收回':'装备',()=>{
     if(worn){p.bag.push(e);p.equipment[e.slot]=null}else equip(p,e.id)
     save();workshop()
   })
   modal.append(el)
 }
 Object.values(p.equipment).filter(Boolean).forEach(e=>row(e,true))
 modal.insertAdjacentHTML('beforeend','<small>安全仓库 · '+p.bag.length+' 件</small>')
 p.bag.forEach(e=>row(e,false))
}
btn('#gear',()=>workshop())
btn('#undo',()=>{if(battle)battle.skill(0);else{army.pop();drawSetup()}})
btn('#clear',()=>{if(battle)battle.skill(1);else{army=[];drawSetup()}})
function toggle(active){
 for(const id of ['#left','#right'])$(id).hidden=active
 for(const el of $('#deck').children)el.disabled=active
 $('#gear').disabled=active
}
btn('#go',()=>{
 if(!modal.hidden)return
 if(battle){fast=!fast;return}
 battle=new Siege(c.stage,p)
 army.forEach(([l,k])=>battle.add(l,k))
 fast=false
 toggle(true)
 $('#hint').textContent='战吼增伤 5 秒 · 圣愈恢复 45% 生命'
 paint()
})
function finish(){
 const win=battle.hp[1]<=0, reward=settle(c,win)
 save()
 battle=null
 header()
 modal.hidden=false
 modal.innerHTML='<h2>'+(win?'魔堡已破':'远征失利')+'</h2><p>'+reward+'</p><button id="again">返回布阵</button>'
 btn('#again',()=>{modal.hidden=true;toggle(false);drawSetup()})
}
const path=[[190,423],[158,414],[114,389],[81,362],[68,333],[74,303],[95,275],[85,241],[65,191],[72,155],[96,128],[131,105],[170,87],[200,78]]
function point(l,d){
 const z=Math.max(0,Math.min(12.999,d*.13)),i=Math.floor(z),a=path[i],b=path[i+1]
 const x=a[0]+(b[0]-a[0])*(z-i)
 return [l?400-x:x,a[1]+(b[1]-a[1])*(z-i)]
}
function bar(x,y,w,f,color){
 ctx.fillStyle='#060911';ctx.fillRect(x-w/2-1,y-1,w+2,6)
 ctx.fillStyle=color;ctx.fillRect(x-w/2,y,w*Math.max(0,f),4)
}
function token(x,y,k,red,hp){
 const col=red?'#ff5636':'#78e2ff'
 ctx.save();ctx.translate(x,y)
 ctx.shadowColor='#000';ctx.shadowBlur=10
 ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fillStyle='#121019';ctx.fill()
 ctx.strokeStyle=col;ctx.lineWidth=1.6;ctx.stroke()
 ctx.shadowBlur=0
 if(art.complete&&art.naturalWidth){
   ctx.save();ctx.clip();ctx.drawImage(art,k*art.width/3,0,art.width/3,art.height,-14,-14,28,28);ctx.restore()
 }
 if(hp!==undefined)bar(0,-20,26,hp,col)
 ctx.restore()
}
const art=new Image()
art.onload=()=>paint()
art.src='cards.jpg'
function paint(){
 ctx.clearRect(0,0,400,500)
 if(!battle){
   let count=[0,0]
   army.forEach(([l,k])=>{const n=count[l]++, [x,y]=point(l,11-(n%2)*8);token(x,y+Math.floor(n/2)*31,k,false)})
   return
 }
 const s=battle
 $('#status').textContent='剩余 '+Math.ceil(90-s.time/10)+' 秒'
 $('#total').textContent='敌袭 '+s.wave+'/5'
 $('#go').textContent=fast?'切回常速':'两倍速'
 ;['#undo','#clear'].forEach((id,i)=>{
   $(id).disabled=s.cooldown[i]>0
   $(id).textContent=(i?'圣愈':'战吼')+(s.cooldown[i]?' '+Math.ceil(s.cooldown[i]/10):'')
 })
 bar(200,68,98,s.hp[1]/s.max[1],'#ff5034')
 bar(200,480,98,s.hp[0]/s.max[0],'#6cedff')
 const positions=new Map()
 for(const u of s.units){
   const [x,y]=point(u.lane,u.pos)
   let at=[x,y]
   for(let i=1;i<=18 && [...positions.values()].some(([a,b])=>Math.hypot(a-at[0],b-at[1])<29);i++){
     const r=i<=6?31:61, angle=i*Math.PI/(i<=6?3:6)
     at=[x+r*Math.cos(angle),y+r*Math.sin(angle)]
   }
   positions.set(u,at)
 }
 const xy=u=>positions.get(u)||point(u.lane,u.pos)
 Array.from($('#deck').children).forEach((el,i)=>{
   el.classList.remove('chosen')
   el.lastChild.textContent='存活 × '+s.units.filter(u=>!u.side&&u.kind===i).length
 })
 for(const u of s.units){
   const [x,y]=xy(u)
   if(u.cd>=8){
     ctx.strokeStyle=u.side?'#ff733d':s.boost?'#ffe865':'#97edff'
     ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...(u.target?xy(u.target):[200,u.side?445:49]));ctx.stroke()
   }
   token(x,y,u.kind,u.side,u.hp/u.max)
 }
}
setInterval(()=>{
 if(!battle)return
 battle.tick()
 if(fast)battle.tick()
 paint()
 if(battle.done){$('#undo').disabled=$('#clear').disabled=false;finish()}
},100)
drawSetup()
