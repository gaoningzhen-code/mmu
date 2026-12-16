import {glyph} from './glyphs'
import {camera} from './camera'
import {allowed,parts,dress,loadout,campaign,forge,price,risk,settle,Siege,troops,gems} from '../../engine/siege'
import {finish,figure} from './finish'
import {equip} from '../../engine/player'
import {enhancementRule,successRate} from '../../engine/enhance'
import {equipmentAttributes} from '../../engine/item'
const $=id=>document.querySelector(id), btn=(id,fn)=>$(id).onclick=fn
const ctx=$('canvas').getContext('2d'), modal=$('aside'), key='ember-pass-v1'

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
$('#gear').innerHTML=glyph('gear')+'装备'
$('#look').innerHTML=glyph('wing')+'翼甲'
function header(){
 $('#stage').textContent='第 '+String(c.stage).padStart(2,'0')+' 关'+(c.lost?' · 追缴':'')
 $('#money').innerHTML='<span>'+glyph('coin')+p.gold.toLocaleString()+'</span><span>'+glyph('gem')+Object.values(p.inventory).reduce((a,b)=>a+b,0)+'</span>'
}
function renderDeck(){
 $('#deck').innerHTML=troops.map((t,i)=>'<button aria-label="'+t.name+' '+t.role+'" title="'+t.name+' · '+t.role+'" aria-pressed="'+(choice===i)+'" class="'+(choice===i?'chosen':'')+'">'+glyph(['knight','mage','titan'][i])+['骑士','法师','巨灵'][i]+'</button>').join('')
 Array.from($('#deck').children).forEach((el,i)=>el.onclick=()=>{
   choice=i
   renderDeck()
   $('#hint').textContent=army.length===6?'已满 · 六队':troops[i].role+' · 点金线外'
 })
}
function drawSetup(){
 refresh()
 header()
 $('#status').textContent=c.lost?'追缴中 · 不再掉装':c.stage<3?'新手保护 · 不掉装':risk(c)?'战败 25% 扣押一件':'未携带装备'
 $('#hint').textContent=army.length===6?'已满 · 可撤回':'点击金线外侧部署'
 $('#total').textContent='出战 '+army.length+' / 6'
 renderDeck()
 if(battle)return
 $('#go').disabled=!army.length
 $('#undo').disabled=$('#clear').disabled=!army.length
 $('#go').innerHTML='出击'+glyph('go')
 $('#undo').innerHTML=glyph('undo')+'撤回'
 $('#clear').innerHTML=glyph('clear')+'清空'
 paint()
}
const icon=i=>'--xy:'+(i%3)*50+'% '+Math.floor(i/3)*50+'%'
const colors={white:'#aeb5c0',blue:'#52b4ff',purple:'#ce83ff',gold:'#ffbc43'}
function workshop(id,msg=''){
 header()
 refresh()
 modal.hidden=false
 const s=suit
 const equipped=parts.map(slot=>p.equipment[slot])
 const e=[...equipped,...p.bag].find(v=>v&&v.id===id)||equipped.find(Boolean)||p.bag[0]
 const worn=!!e&&equipped.includes(e)
 const scroll=$('#bag')?.scrollTop||0
 modal.innerHTML='<div class="row"><h2>装备工坊</h2>'+$('#money').outerHTML.replace('id="money"','class="currency"')+'<button id="back">返回</button></div>'+
 '<div class="summary"><canvas width="480" height="420"></canvas><div><h3>远征 Lv.'+p.level+'　'+(s.set||'散件')+' '+s.count+'/4</h3>攻击 +'+((s.attack-1)*100).toFixed(1)+'%　生命 +'+((s.health-1)*100).toFixed(1)+'%<small>暴击 '+Math.round(s.critChance*100)+'%　吸血 '+Math.round(s.lifeSteal*100)+'%</small><h3>'+(s.count>=2?'星环已激活':'集齐两件激活星环')+'</h3><small>2 件攻击 +8%　3 件生命 +12%<br>4 件暴击 +10%</small></div></div>'+
 '<h3>随军装备</h3><div class="grid" id="worn"></div><div id="details"></div><h3>安全仓库　'+p.bag.length+' 件</h3><div class="grid" id="bag"></div>'
 preview={g:modal.querySelector('canvas').getContext('2d'),values:levels,pieces:s.count}
 btn('#back',()=>{preview=null;modal.hidden=true;drawSetup()})
 function tile(v,i,container){
   const b=document.createElement('button')
   if(!v){
     b.className='tile empty'
     b.disabled=true
     b.textContent=['武器','头盔','胸甲','护腿','战靴'][i]
   }else{
     b.className='tile'+(v===e?' selected':'')
     b.style.cssText=icon(parts.indexOf(v.slot))+';--q:'+colors[v.quality]
     b.title=v.name+' +'+v.enhanceLevel
     b.setAttribute('aria-label',b.title)
     b.innerHTML='<em>+'+v.enhanceLevel+'</em>'
     b.onclick=()=>workshop(v.id)
   }
   $(container).append(b)
 }
 equipped.forEach((v,i)=>tile(v,i,'#worn'))
 p.bag.forEach((v,i)=>tile(v,i,'#bag'))
 $('#bag').scrollTop=scroll
 const panel=$('#details')
 panel.textContent=msg||'暂无装备'
 if(!e)return
 const a=equipmentAttributes(e),n=e.enhanceLevel+1
 const r=worn&&n<=15?enhancementRule(n):null
 panel.innerHTML='<b style="color:'+colors[e.quality]+'">'+e.name+' +'+e.enhanceLevel+'</b>　Lv.'+e.level+'　'+(a.attack?'攻击 '+a.attack.toFixed(1):'防御 '+a.defense.toFixed(1))+
 '<small>'+e.affixes.map(a=>({attackPercent:'攻击',defensePercent:'防御',critChance:'暴击',lifeSteal:'吸血'})[a.stat]+' +'+Math.round(a.value*100)+'%').join('　')+'</small>'+
 '<small id="notice"></small><small>'+(r?price(e)+' 金币 · '+gems[r.gemType]+' '+p.inventory[r.gemType]+'/'+r.gemCount+(n>=10?' · 可能碎装':n>=7?' · 失败降级':''):worn?'已满级':'存放在仓库，战败不会掉落')+'</small>'+
 '<div class="row"><button id="wear">'+(worn?'收回':'装备')+'</button>'+(r?'<button id="forge">强化 '+Math.round(successRate(n,p.luck)*100)+'%</button>':'')+'</div>'
 $('#notice').textContent=msg||(!persistent?'无法保存进度':'')
 if(r)btn('#forge',()=>{
   try{
     const res=forge(p,e)
     save()
     workshop(e.id,({success:'强化成功',destroyed:'装备已破碎',reset:'回退至 +7',downgrade:'降低一级'})[res])
   }catch(err){$('#notice').textContent=err.message}
 })
 btn('#wear',()=>{
   if(worn){p.bag.push(e);p.equipment[e.slot]=null}else equip(p,e.id)
   save();workshop(e.id)
 })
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
 $('#hint').textContent=army.length<6?'攻破魔堡 · 可增援':'全军出击'
 paint()
})
function resolveBattle(){
 const win=battle.won, reward=settle(c,win)
 save()
 battle=null
 refresh()
 header()
 modal.hidden=false
 modal.innerHTML='<div class="result">'+glyph(win?'wing':'knight')+'<h2>'+(win?'魔堡已破':'远征失利')+'</h2><p>'+reward+'</p><button id="again">返回布阵</button></div>'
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
const beginMap=camera($('article>canvas'),(x,y)=>{
 if(!modal.hidden)return
 if(army.length>=6){$('#hint').textContent=battle?'已出战六队':'已满 · 可撤回';return}
 if(!allowed(x,y)){$('#hint').textContent='请点金线外侧';return}
 if(!battle&&army.some(([a,b])=>Math.hypot(x-a,y-b)<30)){$('#hint').textContent='位置太近，请换位';return}
 if(battle&&!battle.add(x,y,choice))return
 army.push([x,y,choice])
 if(battle&&army.length===6)$('#hint').textContent='全军出击'
 if(!battle)drawSetup()
})
function paint(){
 if(preview){
   const {g,values,pieces}=preview
   g.setTransform(g.canvas.width/840,0,0,g.canvas.height/730,0,0)
   const bg=g.createRadialGradient(420,450,0,420,420,400)
   bg.addColorStop(0,'#583126');bg.addColorStop(1,'#11121b')
   g.fillStyle=bg;g.fillRect(0,0,840,730)
   figure(g,420,615,620,0,values,pieces)
   return
 }
 if(!modal.hidden)return
 beginMap(ctx)
 const s=battle
 if(army.length<6){
   ctx.save();ctx.strokeStyle='#ffd080';ctx.setLineDash([5,5]);ctx.strokeRect(55,83,290,314)
   ctx.fillStyle='#ffc5611a';ctx.beginPath();ctx.rect(16,34,368,445);ctx.rect(55,83,290,314);ctx.fill('evenodd');ctx.restore()
 }
 if(!s){
   for(const [x,y,k] of army)figure(ctx,x,y+15,54,k,levels,suit.count,x>200)
   return
 }
 $('#status').textContent='剩余 '+Math.ceil(90-s.time/10)+' 秒 · 已破 '+s.buildings.filter(b=>b.hp<=0).length+'/5'
 $('#total').textContent='出战 '+army.length+'/6'
 $('#go').textContent=fast?'切回常速':'两倍速'
 ;['#undo','#clear'].forEach((id,i)=>{
   $(id).disabled=s.cooldown[i]>0
   const label=s.cooldown[i]?Math.ceil(s.cooldown[i]/10)+'s':i?'圣愈':'战吼'
   if($(id).textContent!==label)$(id).innerHTML=glyph(i?'heal':'rage')+label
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
