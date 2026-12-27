// 小狐狸吉祥物：拖曳換位置、點按轉圈+金幣聲+🪙+1、每滿100跳「別點了！」、長按隱藏
(function(){
var css='#mascot{-webkit-tap-highlight-color:transparent;outline:none;user-select:none;-webkit-user-select:none;position:fixed;right:16px;bottom:16px;z-index:100;width:96px;cursor:grab;touch-action:none;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))}'
+'#mascot video{width:100%;display:block}'
+'#mascot.spin{animation:mspin .7s ease}'
+'@keyframes mspin{0%{transform:rotate(0) scale(1)}50%{transform:rotate(180deg) scale(1.12)}100%{transform:rotate(360deg) scale(1)}}'
+'.plusone{position:fixed;z-index:300;font-size:20px;font-weight:900;color:#f59e0b;text-shadow:2px 2px 0 #111;pointer-events:none;animation:mrise .5s ease-out forwards}'
+'@keyframes mrise{0%{transform:translateY(0) scale(1);opacity:1}60%{opacity:1}100%{transform:translateY(-60px) scale(1.2);opacity:0}}'
+'#mcount{position:fixed;z-index:300;color:#f59e0b;text-shadow:2px 2px 0 #111;font-size:22px;font-weight:900;display:none;pointer-events:none}'
+'#showMascot{position:fixed;right:10px;bottom:10px;z-index:300;width:34px;height:34px;border-radius:50%;background:#cbbcf4;border:3px solid #111;font-size:16px;display:none;cursor:pointer;-webkit-tap-highlight-color:transparent}';
var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
var mascot=document.createElement('div');mascot.id='mascot';
mascot.innerHTML='<video src="mascot.webm" autoplay loop muted playsinline disablepictureinpicture></video>';
document.body.appendChild(mascot);
var countEl=document.createElement('div');countEl.id='mcount';document.body.appendChild(countEl);
var showBtn=document.createElement('button');showBtn.id='showMascot';showBtn.textContent='🦊';document.body.appendChild(showBtn);
var clickCount=0;try{var today=new Date().toDateString();if(localStorage.getItem('mascotDate')!==today){localStorage.setItem('mascotDate',today);localStorage.setItem('mascotCount','0');}clickCount=parseInt(localStorage.getItem('mascotCount')||'0');}catch(e){}
function showCount(){var r=mascot.getBoundingClientRect();countEl.textContent='🪙 +'+clickCount;countEl.style.left=(r.left+r.width/2-45)+'px';countEl.style.top=(r.top-42)+'px';countEl.style.display='block';countEl.style.transition='none';countEl.style.opacity='1';countEl.style.transform='translateY(0)';void countEl.offsetWidth;countEl.style.transition='transform .8s ease-out,opacity .8s ease-out';countEl.style.transform='translateY(-46px)';countEl.style.opacity='0';}
function coin(){try{var ctx=coin.ctx||(coin.ctx=new (window.AudioContext||window.webkitAudioContext)());[[988,0],[1319,0.11]].forEach(function(n){var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+n[1];o.type='square';o.frequency.value=n[0];g.gain.setValueAtTime(0.07,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.4);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+0.42);});}catch(e){}}
var dragging=false,moved=false,startX,startY,origX,origY;
try{var saved=JSON.parse(localStorage.getItem('mascotPos'));if(saved){mascot.style.left=saved.x+'px';mascot.style.top=saved.y+'px';mascot.style.right='auto';mascot.style.bottom='auto';}}catch(e){}
mascot.addEventListener('pointerdown',function(e){dragging=true;moved=false;startX=e.clientX;startY=e.clientY;var r=mascot.getBoundingClientRect();origX=r.left;origY=r.top;mascot.setPointerCapture(e.pointerId);});
mascot.addEventListener('pointermove',function(e){if(!dragging)return;var dx=e.clientX-startX,dy=e.clientY-startY;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(moved){mascot.style.left=Math.max(0,Math.min(window.innerWidth-96,origX+dx))+'px';mascot.style.top=Math.max(0,Math.min(window.innerHeight-110,origY+dy))+'px';mascot.style.right='auto';mascot.style.bottom='auto';}});
mascot.addEventListener('pointerup',function(){dragging=false;if(moved){var r=mascot.getBoundingClientRect();try{localStorage.setItem('mascotPos',JSON.stringify({x:r.left,y:r.top}));}catch(err){}}});
mascot.addEventListener('click',function(){
 if(moved){moved=false;return;}
 mascot.classList.remove('spin');void mascot.offsetWidth;mascot.classList.add('spin');coin();
 clickCount++;try{localStorage.setItem('mascotCount',clickCount);}catch(e){}showCount();
 if(clickCount%100===0){var m=document.createElement('div');m.className='plusone';m.textContent='別點了！';m.style.fontSize='30px';m.style.color='#dc2626';var mm=mascot.getBoundingClientRect();m.style.left=(mm.left+mm.width/2-60)+'px';m.style.top=(mm.top-70)+'px';document.body.appendChild(m);setTimeout(function(){m.remove();},1600);}

});
var pressTimer;
mascot.addEventListener('pointerdown',function(){pressTimer=setTimeout(function(){if(!moved){mascot.style.display='none';countEl.style.display='none';showBtn.style.display='block';}},600);});
['pointerup','pointercancel'].forEach(function(ev){mascot.addEventListener(ev,function(){clearTimeout(pressTimer);});});
showBtn.addEventListener('click',function(){mascot.style.display='block';showBtn.style.display='none';});

// 作答時自動隱藏狐狸，交卷回首頁再出現
setInterval(function(){var paper=document.getElementById('paper');if(!paper)return;var inExam=paper.offsetParent!==null&&paper.innerHTML.trim()!=='';mascot.style.visibility=inExam?'hidden':'visible';if(inExam)countEl.style.display='none';},500);
})();
