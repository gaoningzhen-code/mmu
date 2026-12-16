import {allowed,dress,loadout,campaign,forge,price,risk,settle,Siege,troops,gems} from '../../engine/siege'
import {finish,figure} from './finish'
import {equip} from '../../engine/player'
import {enhancementRule,successRate} from '../../engine/enhance'
import {equipmentAttributes} from '../../engine/item'
const $=id=>document.querySelector(id), btn=(id,fn)=>$(id).onclick=fn
const ctx=$('canvas').getContext('2d'), modal=$('aside'), key='ember-pass-v1'
ctx.scale(2.4,2.4)
let c=campaign(), persistent=true
try{c=JSON.parse(localStorage.getItem(key))||c}catch{persistent=false}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(c))}catch{persistent=false}}
let army=[[93,425,0],[153,451,1],[247,451,1],[307,425,2]],choice=2,battle=null,fast=false
const p=c.p
if(!c.outfitVersion){
  for(const e of [...p.bag,...Object.values(p.equipment),c.lost])if(e)dress(e)
  p.level=Math.min(500,c.stage)
  c.outfitVersion=1
  save()
}
let levels=finish(p), suit=loadout(p),preview=null
function refresh(){levels=finish(p);suit=loadout(p)}
function header(){
 $('#stage').textContent='第 '+String(c.stage).padStart(2,'0')+' 关  /  '+(c.lost?'追缴装备':'魔堡远征')
 $('#money').textContent='金币 '+p.gold+'  ·  宝石 '+Object.values(p.inventory).reduce((a,b)=>a+b,0)
}
function drawSetup(){
 refresh()
 header()
 $('#status').textContent=c.lost?'追缴中 · 不再掉装':c.stage<3?'新手保护 · 不掉装':risk(c)?'战败 25% 扣押一件':'未携带装备'
 $('#hint').textContent=army.length===6?'阵容已满，可撤回调整':'选兵后点击金线外侧部署'
 $('#total').textContent='出战 '+army.length+' / 6'
 $('#deck').innerHTML=troops.map((t,i)=>'<button style="--pos:'+i*50+'%" class="'+(choice===i?'chosen':'')+'">'+t.name+'<small>'+t.role+'</small></button>').join('')
 Array.from($('#deck').children).forEach((el,i)=>el.onclick=()=>{choice=i;drawSetup()})
 $('#go').disabled=!army.length
 $('#undo').disabled=$('#clear').disabled=!army.length
 $('#go').textContent='进攻魔堡'
 $('#undo').textContent='撤回'
 $('#clear').textContent='清空'
 paint()
}
function workshop(msg=''){
 header()
 modal.hidden=false
 refresh();const s=suit
 modal.innerHTML='<div class="row"><h2>装备工坊</h2><button id="back">返回</button></div>全军攻击 +'+((s.attack-1)*100).toFixed(1)+'%　生命 +'+((s.health-1)*100).toFixed(1)+'%<small>远征 Lv.'+p.level+' · 暴击 '+Math.round(s.critChance*100)+'% · 吸血 '+Math.round(s.lifeSteal*100)+'%<br>'+(s.set||'无套装')+' '+s.count+'/4 · '+(s.count>=2?'星环已激活':'星环未激活')+'<br>两件攻击 +8% ｜ 三件生命 +12% ｜ 四件暴击 +10%</small><p id="notice"></p><small>随军装备 · 点击收回可存入安全仓库</small>'
 $('#notice').textContent=msg|| (persistent?'金币与宝石共同强化，最高 +15':'当前环境无法保存进度')
 btn('#back',()=>{modal.hidden=true;drawSetup()})
 function row(e,worn){
   const el=document.createElement('div'), attr=equipmentAttributes(e)
   el.className='row'
   el.innerHTML='<b style="color:'+({gold:'#ffcd50',purple:'#d699ff',blue:'#91ceff',white:'#eee'})[e.quality]+';text-shadow:0 0 '+(e.enhanceLevel>=9?e.enhanceLevel-4:0)+'px #ff6600">'+e.name+' +'+e.enhanceLevel+'<small>'+(attr.attack?'攻击 '+attr.attack.toFixed(1):'防御 '+attr.defense.toFixed(1))+'</small></b>'
   el.firstChild.insertAdjacentHTML('beforeend','<small>Lv.'+e.level+' · '+e.affixes.map(a=>({attackPercent:'攻击',defensePercent:'防御',critChance:'暴击',lifeSteal:'吸血'})[a.stat]+'+'+Math.round(a.value*100)+'%').join(' ')+'</small>')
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
btn('#gear',()=>{preview=null;workshop()})
btn('#undo',()=>{if(battle)battle.skill(0);else{army.pop();drawSetup()}})
btn('#clear',()=>{if(battle)battle.skill(1);else{army=[];drawSetup()}})
function toggle(active){
 $('#look').hidden=active
 $('#gear').disabled=active
}
btn('#go',()=>{
 if(!modal.hidden)return
 if(battle){fast=!fast;return}
 battle=new Siege(c.stage,p)
 army.forEach(a=>battle.add(...a))
 fast=false
 toggle(true)
 $('#hint').textContent=army.length<6?'攻破中央魔堡 · 外围可增援':'攻破中央魔堡 · 全军出击'
 paint()
})
function resolveBattle(){
 const win=battle.won, reward=settle(c,win)
 save()
 battle=null
 refresh()
 header()
 modal.hidden=false
 modal.innerHTML='<h2>'+(win?'魔堡已破':'远征失利')+'</h2><p>'+reward+'</p><button id="again">返回布阵</button>'
 btn('#again',()=>{modal.hidden=true;toggle(false);drawSetup()})
}
function bar(x,y,w,f,color){
 ctx.fillStyle='#060911';ctx.fillRect(x-w/2-1,y-1,w+2,6)
 ctx.fillStyle=color;ctx.fillRect(x-w/2,y,w*Math.max(0,f),4)
}
btn('#look',()=>{
 modal.hidden=false
 modal.innerHTML='<div class="row"><h2>赤焰翼甲</h2><button id="close">返回</button></div><canvas width="840" height="730"></canvas><nav></nav><p id="desc"></p><small>试穿不消耗宝石，也不改变出战装备。</small>'
 const g=modal.querySelector('canvas').getContext('2d')
 const nav=modal.querySelector('nav')
 for(const n of [-1,0,9,15]){
   const el=document.createElement('button')
   el.textContent=n<0?'随军':('+'+n)
   el.onclick=()=>{
     for(const child of nav.children)child.classList.toggle('active',child===el)
     preview={g,values:n<0?levels:Array(5).fill(n),pieces:n<0?suit.count:4}
     $('#desc').textContent=n<0?'当前随军 · '+(suit.set||'无套装')+' '+suit.count+'/4':'全套 +'+n+'　·　四件星环　·　'+(n===0?'暗红原色':n===9?'赤金流光':'白金辉耀')
   }
   nav.append(el)
 }
 nav.lastChild.click()
 btn('#close',()=>{preview=null;modal.hidden=true;drawSetup()})
})
$('article>canvas').onpointerdown=e=>{
 if(!modal.hidden)return
 const r=e.currentTarget.getBoundingClientRect()
 const x=(e.clientX-r.left)*400/r.width,y=(e.clientY-r.top)*500/r.height
 if(army.length>=6){$('#hint').textContent=battle?'已出战六队':'阵容已满，可撤回调整';return}
 if(!allowed(x,y)){$('#hint').textContent='请点金色虚线外的空地';return}
 if(!battle&&army.some(([a,b])=>Math.hypot(x-a,y-b)<30)){$('#hint').textContent='位置太近，换一处空地';return}
 if(battle&&!battle.add(x,y,choice))return
 army.push([x,y,choice])
 if(battle&&army.length===6)$('#hint').textContent='攻破中央魔堡 · 全军出击'
 if(!battle)drawSetup()
}
function paint(){
 if(preview){
   const {g,values,pieces}=preview
   const bg=g.createRadialGradient(420,450,0,420,420,400)
   bg.addColorStop(0,'#583126');bg.addColorStop(1,'#11121b')
   g.fillStyle=bg;g.fillRect(0,0,840,730)
   figure(g,420,615,620,0,values,pieces)
   return
 }
 if(!modal.hidden)return
 ctx.clearRect(0,0,400,500)
 const s=battle
 if(army.length<6){
   ctx.save();ctx.strokeStyle='#ffd080';ctx.setLineDash([5,5]);ctx.strokeRect(55,83,290,314)
   ctx.fillStyle='#ffc5611a';ctx.beginPath();ctx.rect(16,34,368,445);ctx.rect(55,83,290,314);ctx.fill('evenodd');ctx.restore()
 }
 if(!s){
   for(const [x,y,k] of army)figure(ctx,x,y+15,54,k,levels,suit.count,x>200)
   return
 }
 $('#status').textContent='剩余 '+Math.ceil(90-s.time/10)+' 秒'
 $('#total').textContent='出战 '+army.length+'/6'
 $('#go').textContent=fast?'切回常速':'两倍速'
 ;['#undo','#clear'].forEach((id,i)=>{
   $(id).disabled=s.cooldown[i]>0
   $(id).textContent=(i?'圣愈':'战吼')+(s.cooldown[i]?' '+Math.ceil(s.cooldown[i]/10):'')
 })
 const all=[...s.buildings,...s.guards,...s.allies].sort((a,b)=>a.y-b.y)
 for(const u of all){
   const {x,y,kind:k,target:t}=u
   if(u.hp<=0){
     if(k===4){
       const smoke=ctx.createRadialGradient(x,y-12,9,x,y-12,46)
       smoke.addColorStop(0,'#201819');smoke.addColorStop(.55,'#191419fa');smoke.addColorStop(1,'#16121700')
       ctx.fillStyle=smoke;ctx.fillRect(x-46,y-58,92,92)
       ctx.fillStyle='#ff8f44';ctx.font='bold 12px serif';ctx.fillText('已破',x-12,y-10)
     }
     continue
   }
   if(k<4)figure(ctx,x,y+11,k===3?34:44,k===3?2:k,k===3?[0,0,0,0,0]:levels,k===3?0:suit.count,t?t.x<x:x>200,k===3)
   bar(x,y-(k===5?116:k===4?52:35),k===5?106:29,u.hp/u.max,k<3?'#5fe3ff':'#ef5033')
   if(u.cd>=8&&t){
     ctx.save();ctx.strokeStyle=k>=3?'#fe6029':k===1?'#88edff':'#ffcf67'
     ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=10;ctx.lineWidth=2
     ctx.beginPath();ctx.moveTo(x,y-(k===5?44:k===4?28:6));ctx.lineTo(t.x,t.y-6);ctx.stroke()
     ctx.fillStyle='#fff2c9';ctx.font='bold 13px serif';ctx.fillText(Math.round(u.hit),t.x,t.y-17-(10-u.cd)*4);ctx.restore()
   }
 }
}
setInterval(()=>{
 if(battle){
   battle.tick()
   if(fast)battle.tick()
   if(battle.done){$('#undo').disabled=$('#clear').disabled=false;resolveBattle()}
 }
},100)
let last=0
function frame(t){
 if(t-last>32){paint();last=t}
 requestAnimationFrame(frame)
}
drawSetup()
requestAnimationFrame(frame)
