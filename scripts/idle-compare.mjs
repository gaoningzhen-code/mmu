// Usage: node scripts/idle-compare.mjs preceding.mp4 current.mp4 output.html
import { readFileSync, writeFileSync } from 'node:fs'
const [, , before, after, target] = process.argv
const clip = file => 'data:video/mp4;base64,' + readFileSync(file).toString('base64')
writeFileSync(target, `<!doctype html>
<html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>海皇 · 呼吸待机对比</title>
<style>
*{box-sizing:border-box}
body{background:#0b0f12;color:#f4f3ef;font:15px system-ui;margin:0}
main{margin:auto;width:min(560px,100%,66dvh);min-width:min(100%,314px);padding:12px}
header,footer,nav{display:flex;justify-content:space-between;align-items:center;gap:7px}
h1{font-size:19px;margin:.5em 0}small,output{color:#adbec4;font-size:12px;font-variant-numeric:tabular-nums}
section{background:#050505;position:relative;aspect-ratio:7/9;isolation:isolate;overflow:hidden;border-radius:9px;--x:45%;user-select:none;touch-action:none}
video,section input{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
video:last-of-type{clip-path:inset(0 0 0 var(--x))}
section input{opacity:0;cursor:ew-resize;margin:0;pointer-events:auto}
section:focus-within{outline:1px solid #e9ba75}
i{position:absolute;left:var(--x);height:100%;width:1px;background:#e6cda8;pointer-events:none}
i:after{content:'‹  ›';font:700 22px system-ui;position:absolute;top:52%;left:0;transform:translate(-50%,-50%);border-radius:50%;background:#e6cda8;color:#282019;width:36px;height:36px;text-align:center;line-height:32px}
nav{position:absolute;top:12px;left:10px;right:10px;pointer-events:none}
nav span{padding:5px 10px;background:#1e2226e0;border-radius:6px;font-size:12px}
button{font:inherit;font-size:13px;flex:1;min-height:40px;color:inherit;border:0;border-radius:7px;background:#232b30;cursor:pointer}
button[aria-pressed=true],#play{background:#e6cda8;color:#21190e}
#seek{margin:14px 0;accent-color:#e6cda8;width:100%}
p{margin:9px 0;text-align:center}
</style>
<main><header><h1>海皇 · 静息</h1><output>01 / 96</output></header>
<section>
<video muted playsinline preload="auto" src="${clip(before)}"></video>
<video muted playsinline preload="auto" src="${clip(after)}"></video>
<i></i><input id="split" aria-label="两版分界线" type="range" value="45" min="0" max="100">
<nav><span>上一版</span><span>新版</span></nav>
</section>
<input type="range" id="seek" aria-label="画面帧数" min="0" max="95" value="0">
<footer><button id="prev">上一帧</button><button id="play">播放</button><button id="next">下一帧</button><button id="slow">半速</button></footer>
<p><small>左右拖动画面对比 · 4 秒循环 · 24 帧/秒</small></p></main>
<script>
const $=id=>document.getElementById(id), videos=[...document.querySelectorAll('video')]
const [a,b]=videos
const split=$('split'),seek=$('seek')
split.oninput=()=>{
 document.querySelector('section').style.setProperty('--x',split.value+'%')
 document.querySelector('nav span').style.opacity=split.value>17?1:0
 document.querySelector('nav span:last-child').style.opacity=split.value<83?1:0
}
let playing=false,rate=1
function display(n){
 seek.value=n
 document.querySelector('output').textContent=String(n+1).padStart(2,'0')+' / 96'
}
function jump(n){
 playing=false
 $('play').textContent='播放'
 n=(n+96)%96
 for(const v of videos){v.pause();v.currentTime=(n+.1)/24}
 display(n)
}
async function run(){
 playing=true
 $('play').textContent='暂停'
 try{await Promise.all(videos.map(v=>{v.muted=true;v.playbackRate=rate;return v.play()}))}
 catch{if(playing)jump(+seek.value)}
}
$('play').onclick=()=>playing?jump(+seek.value):run()
$('prev').onclick=()=>jump(+seek.value-1)
$('next').onclick=()=>jump(+seek.value+1)
seek.oninput=()=>jump(+seek.value)
$('slow').onclick=()=>{
 rate=rate===1?.5:1
 $('slow').setAttribute('aria-pressed',String(rate===.5))
 videos.forEach(v=>v.playbackRate=rate)
}
for(const v of videos)v.loop=true
function tick(){
 if(playing){
   if(!a.seeking&&!b.seeking&&Math.abs(a.currentTime-b.currentTime)>.045)b.currentTime=a.currentTime
   display(Math.min(95,Math.floor(a.currentTime*24)))
 }
 requestAnimationFrame(tick)
}
tick()
run()
</script></html>`)
